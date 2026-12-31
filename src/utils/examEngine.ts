import type { ExamAttempt, QuizQuestion, UserProgress } from '../types/g1';
import { QUESTION_BANK } from '../data/questions';
import { HANDBOOK_MODULES } from '../data/handbookModules';
import { ROAD_SIGNS } from '../data/roadSigns';

export type ExamMode = ExamAttempt['mode'];

export const G1_SECTION_SIZE = 20;
export const G1_PASS_MARK = 16; // 80% required in EACH section independently

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Generates an exam session matching official Ontario DriveTest rules.
 * - 'full-g1': Exactly 20 Road Signs followed by 20 Rules of the Road (40 total).
 * - 'signs-only': 20 Road Signs questions.
 * - 'rules-only': 20 Rules of the Road questions.
 * - 'weak-spots': Up to 20 questions prioritizing previously missed questions.
 * - 'quick-10': 5 Signs + 5 Rules for a rapid 3-minute drill.
 */
export function buildExamQuestions(
  mode: ExamMode,
  missedIds: string[] = [],
  rng: () => number = Math.random
): QuizQuestion[] {
  const allSigns = QUESTION_BANK.filter((q) => q.section === 'signs');
  const allRules = QUESTION_BANK.filter((q) => q.section === 'rules');

  if (mode === 'full-g1') {
    const signs = shuffleArray(allSigns, rng).slice(0, G1_SECTION_SIZE);
    const rules = shuffleArray(allRules, rng).slice(0, G1_SECTION_SIZE);
    return [...signs, ...rules];
  }

  if (mode === 'signs-only') {
    return shuffleArray(allSigns, rng).slice(0, G1_SECTION_SIZE);
  }

  if (mode === 'rules-only') {
    return shuffleArray(allRules, rng).slice(0, G1_SECTION_SIZE);
  }

  if (mode === 'quick-10') {
    const signs = shuffleArray(allSigns, rng).slice(0, 5);
    const rules = shuffleArray(allRules, rng).slice(0, 5);
    return shuffleArray([...signs, ...rules], rng);
  }

  // weak-spots mode: prioritize missed questions, top up with random if fewer than 10
  const missedSet = new Set(missedIds);
  const missedQuestions = shuffleArray(
    QUESTION_BANK.filter((q) => missedSet.has(q.id)),
    rng
  );
  if (missedQuestions.length >= 10) {
    return missedQuestions.slice(0, 20);
  }
  const remainder = shuffleArray(
    QUESTION_BANK.filter((q) => !missedSet.has(q.id)),
    rng
  ).slice(0, 10 - missedQuestions.length);
  return [...missedQuestions, ...remainder];
}

export interface ExamEvaluation {
  signsCorrect: number;
  signsTotal: number;
  rulesCorrect: number;
  rulesTotal: number;
  signsPassed: boolean;
  rulesPassed: boolean;
  overallPassed: boolean;
  totalCorrect: number;
  totalQuestions: number;
  missedQuestionIds: string[];
  correctQuestionIds: string[];
}

/**
 * Evaluates answers using the authentic Ontario G1 per-section 80% pass rule:
 * You MUST score >= 80% in Road Signs AND >= 80% in Rules of the Road independently.
 */
export function evaluateExam(
  questions: QuizQuestion[],
  answers: Record<string, number>
): ExamEvaluation {
  let signsCorrect = 0;
  let signsTotal = 0;
  let rulesCorrect = 0;
  let rulesTotal = 0;
  const missedQuestionIds: string[] = [];
  const correctQuestionIds: string[] = [];

  for (const q of questions) {
    const isCorrect = answers[q.id] === q.correctIndex;
    if (q.section === 'signs') {
      signsTotal += 1;
      if (isCorrect) signsCorrect += 1;
    } else {
      rulesTotal += 1;
      if (isCorrect) rulesCorrect += 1;
    }
    if (isCorrect) {
      correctQuestionIds.push(q.id);
    } else {
      missedQuestionIds.push(q.id);
    }
  }

  const signsPassThreshold = signsTotal > 0 ? Math.ceil(signsTotal * 0.8) : 0;
  const rulesPassThreshold = rulesTotal > 0 ? Math.ceil(rulesTotal * 0.8) : 0;

  const signsPassed = signsTotal === 0 ? true : signsCorrect >= signsPassThreshold;
  const rulesPassed = rulesTotal === 0 ? true : rulesCorrect >= rulesPassThreshold;
  const overallPassed = signsPassed && rulesPassed && questions.length > 0;

  return {
    signsCorrect,
    signsTotal,
    rulesCorrect,
    rulesTotal,
    signsPassed,
    rulesPassed,
    overallPassed,
    totalCorrect: signsCorrect + rulesCorrect,
    totalQuestions: questions.length,
    missedQuestionIds,
    correctQuestionIds,
  };
}

/**
 * Calculates overall G1 Exam Readiness (0 - 100%):
 * - 30% Official Handbook Modules Completed
 * - 25% Road Signs Mastered
 * - 25% Question Bank Coverage (correct unique questions)
 * - 20% Recent Mock Exam Performance
 */
export function computeReadinessScore(progress: UserProgress): {
  overall: number;
  handbookPct: number;
  signsPct: number;
  questionsPct: number;
  examPct: number;
  statusLabel: string;
} {
  const handbookPct = Math.round(
    (Math.min(progress.completedModules.length, HANDBOOK_MODULES.length) / HANDBOOK_MODULES.length) * 100
  );
  const signsPct = Math.round(
    (Math.min(progress.masteredSignIds.length, ROAD_SIGNS.length) / ROAD_SIGNS.length) * 100
  );
  const questionsPct = Math.round(
    (Math.min(progress.answeredCorrectIds.length, QUESTION_BANK.length) / QUESTION_BANK.length) * 100
  );

  const recentExams = progress.examHistory.slice(0, 3);
  let examPct = 0;
  if (recentExams.length > 0) {
    const avg =
      recentExams.reduce((sum, ex) => {
        const total = ex.signsTotal + ex.rulesTotal;
        const pct = total > 0 ? ((ex.signsCorrect + ex.rulesCorrect) / total) * 100 : 0;
        return sum + pct;
      }, 0) / recentExams.length;
    examPct = Math.round(avg);
  }

  const overall = Math.min(
    100,
    Math.round(handbookPct * 0.3 + signsPct * 0.25 + questionsPct * 0.25 + examPct * 0.2)
  );

  let statusLabel = 'Just Getting Started';
  if (overall >= 85) statusLabel = 'DriveTest Ready!';
  else if (overall >= 65) statusLabel = 'Almost Test-Ready';
  else if (overall >= 35) statusLabel = 'Building Momentum';
  else if (overall > 0) statusLabel = 'Off to a Great Start';

  return { overall, handbookPct, signsPct, questionsPct, examPct, statusLabel };
}
