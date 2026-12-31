import { describe, expect, it } from 'vitest';
import { QUESTION_BANK } from '../data/questions';
import { ROAD_SIGNS, ROAD_SIGN_MAP } from '../data/roadSigns';
import { HANDBOOK_MODULES } from '../data/handbookModules';
import {
  buildExamQuestions,
  computeReadinessScore,
  evaluateExam,
  G1_SECTION_SIZE,
} from './examEngine';
import { DEFAULT_PROGRESS } from '../hooks/useUserProgress';

describe('Official MTO Content Integrity', () => {
  it('has unique IDs across all road signs, handbook modules, and questions', () => {
    const signIds = new Set(ROAD_SIGNS.map((s) => s.id));
    expect(signIds.size).toBe(ROAD_SIGNS.length);

    const modIds = new Set(HANDBOOK_MODULES.map((m) => m.id));
    expect(modIds.size).toBe(HANDBOOK_MODULES.length);

    const qIds = new Set(QUESTION_BANK.map((q) => q.id));
    expect(qIds.size).toBe(QUESTION_BANK.length);
  });

  it('has at least 20 road sign questions and 20 rules questions for full G1 mock exams', () => {
    const signQuestions = QUESTION_BANK.filter((q) => q.section === 'signs');
    const ruleQuestions = QUESTION_BANK.filter((q) => q.section === 'rules');
    expect(signQuestions.length).toBeGreaterThanOrEqual(G1_SECTION_SIZE);
    expect(ruleQuestions.length).toBeGreaterThanOrEqual(G1_SECTION_SIZE);
  });

  it('links every sign question to a valid SVG sign and every handbook quick-check to a valid question', () => {
    const qMap = new Map(QUESTION_BANK.map((q) => [q.id, q]));

    for (const q of QUESTION_BANK) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThanOrEqual(3);
      expect(q.mtoUrl.startsWith('https://www.ontario.ca/')).toBe(true);
      if (q.section === 'signs') {
        expect(q.signId).toBeDefined();
        expect(ROAD_SIGN_MAP[q.signId!]).toBeDefined();
      }
    }

    for (const mod of HANDBOOK_MODULES) {
      expect(mod.mtoUrl.startsWith('https://www.ontario.ca/')).toBe(true);
      expect(mod.quickCheckQuestionIds.length).toBeGreaterThanOrEqual(3);
      for (const qId of mod.quickCheckQuestionIds) {
        expect(qMap.has(qId)).toBe(true);
      }
    }
  });
});

describe('DriveTest G1 Exam Engine', () => {
  it('generates a full G1 exam with 20 road signs followed by 20 rules questions', () => {
    const exam = buildExamQuestions('full-g1');
    expect(exam).toHaveLength(40);
    const firstHalf = exam.slice(0, 20);
    const secondHalf = exam.slice(20, 40);
    expect(firstHalf.every((q) => q.section === 'signs')).toBe(true);
    expect(secondHalf.every((q) => q.section === 'rules')).toBe(true);
    expect(new Set(exam.map((q) => q.id)).size).toBe(40);
  });

  it('enforces the independent 16/20 (80%) per-section pass rule', () => {
    const exam = buildExamQuestions('full-g1');

    // Scenario 1: 19/20 signs + 15/20 rules = 34/40 (85% overall) -> MUST FAIL rules & overall!
    const answersTrap: Record<string, number> = {};
    exam.forEach((q, idx) => {
      const wrongIdx = (q.correctIndex + 1) % 4;
      if (idx < 20) {
        // Signs: miss 1 (19/20)
        answersTrap[q.id] = idx === 0 ? wrongIdx : q.correctIndex;
      } else {
        // Rules: miss 5 (15/20)
        answersTrap[q.id] = idx < 25 ? wrongIdx : q.correctIndex;
      }
    });

    const trapResult = evaluateExam(exam, answersTrap);
    expect(trapResult.signsCorrect).toBe(19);
    expect(trapResult.rulesCorrect).toBe(15);
    expect(trapResult.signsPassed).toBe(true);
    expect(trapResult.rulesPassed).toBe(false);
    expect(trapResult.overallPassed).toBe(false);

    // Scenario 2: 16/20 signs + 16/20 rules -> MUST PASS both & overall!
    const answersPass: Record<string, number> = {};
    exam.forEach((q, idx) => {
      const wrongIdx = (q.correctIndex + 1) % 4;
      if (idx < 20) {
        answersPass[q.id] = idx < 4 ? wrongIdx : q.correctIndex;
      } else {
        answersPass[q.id] = idx < 24 ? wrongIdx : q.correctIndex;
      }
    });

    const passResult = evaluateExam(exam, answersPass);
    expect(passResult.signsCorrect).toBe(16);
    expect(passResult.rulesCorrect).toBe(16);
    expect(passResult.signsPassed).toBe(true);
    expect(passResult.rulesPassed).toBe(true);
    expect(passResult.overallPassed).toBe(true);
  });

  it('prioritizes missed questions in weak-spots drill mode', () => {
    const missed = ['r-school-bus', 's-no-stopping', 'r-hill-uphill-curb'];
    const drill = buildExamQuestions('weak-spots', missed);
    expect(drill).toHaveLength(10);
    const drillIds = new Set(drill.map((q) => q.id));
    for (const id of missed) {
      expect(drillIds.has(id)).toBe(true);
    }
  });

  it('computes readiness score accurately from 0% to 100%', () => {
    const empty = computeReadinessScore(DEFAULT_PROGRESS);
    expect(empty.overall).toBe(0);

    const full = computeReadinessScore({
      ...DEFAULT_PROGRESS,
      completedModules: HANDBOOK_MODULES.map((m) => m.id),
      masteredSignIds: ROAD_SIGNS.map((s) => s.id),
      answeredCorrectIds: QUESTION_BANK.map((q) => q.id),
      examHistory: [
        {
          id: 'e1',
          dateIso: new Date().toISOString(),
          mode: 'full-g1',
          signsCorrect: 20,
          signsTotal: 20,
          rulesCorrect: 20,
          rulesTotal: 20,
          passed: true,
          durationSec: 600,
        },
      ],
    });
    expect(full.overall).toBe(100);
    expect(full.statusLabel).toBe('DriveTest Ready!');
  });
});
