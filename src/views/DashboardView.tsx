import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Flame,
  OctagonAlert,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import type { AppTab, UserProgress } from '../types/g1';
import { HANDBOOK_MODULES } from '../data/handbookModules';
import { ROAD_SIGNS } from '../data/roadSigns';
import { QUESTION_BANK } from '../data/questions';
import { computeReadinessScore, type ExamMode } from '../utils/examEngine';

interface DashboardViewProps {
  progress: UserProgress;
  onNavigate: (tab: AppTab) => void;
  onOpenModule: (moduleId: string) => void;
  onStartExam: (mode: ExamMode) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  onNavigate,
  onOpenModule,
  onStartExam,
}) => {
  const readiness = computeReadinessScore(progress);
  const nextModule =
    HANDBOOK_MODULES.find((m) => !progress.completedModules.includes(m.id)) ?? HANDBOOK_MODULES[0];
  const passedExams = progress.examHistory.filter((e) => e.passed).length;

  // Smart recommendation logic
  const recommendation = (() => {
    if (progress.missedQuestionIds.length >= 4) {
      return {
        badge: 'High-Impact Review',
        title: `Fix your ${progress.missedQuestionIds.length} missed questions`,
        subtitle: 'Targeted review of past mistakes boosts your G1 pass score fastest.',
        cta: 'Drill Weak Spots',
        action: () => onStartExam('weak-spots'),
      };
    }
    if (progress.completedModules.length < HANDBOOK_MODULES.length) {
      return {
        badge: `Lesson ${nextModule.order} of ${HANDBOOK_MODULES.length}`,
        title: nextModule.title,
        subtitle: nextModule.subtitle,
        cta: 'Continue Handbook Lesson',
        action: () => onOpenModule(nextModule.id),
      };
    }
    if (progress.masteredSignIds.length < ROAD_SIGNS.length * 0.75) {
      return {
        badge: 'Road Signs Studio',
        title: 'Master the 32 Official Ontario Signs',
        subtitle: 'Half of your G1 test (20 questions) is road signs. Flip flashcards until every sign is instant.',
        cta: 'Practice Sign Flashcards',
        action: () => onNavigate('signs'),
      };
    }
    return {
      badge: 'Full Simulation',
      title: 'Take a Full 40-Question DriveTest G1 Mock',
      subtitle: '20 Road Signs + 20 Rules of the Road with authentic independent 16/20 pass scoring.',
      cta: 'Start Full G1 Mock',
      action: () => onStartExam('full-g1'),
    };
  })();

  const circumference = 2 * Math.PI * 52;
  const strokeDashoffset = circumference - (readiness.overall / 100) * circumference;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 rounded-3xl bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-700 text-white p-6 sm:p-8 shadow-lg shadow-emerald-950/10 relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-16 right-16 w-48 h-48 rounded-full bg-emerald-400/20 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col justify-between h-full gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold tracking-wide text-emerald-50 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                {recommendation.badge}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                {recommendation.title}
              </h1>
              <p className="text-emerald-100 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
                {recommendation.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={recommendation.action}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-emerald-900 font-bold text-sm hover:bg-emerald-50 transition shadow-sm cursor-pointer"
              >
                {recommendation.cta}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onStartExam('full-g1')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur-sm transition cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                Full 40-Q G1 Mock
              </button>
            </div>
          </div>
        </div>

        {/* Exam Readiness Card */}
        <div className="lg:col-span-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                G1 Readiness Score
              </p>
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
                {readiness.statusLabel}
              </p>
            </div>
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 text-xs font-bold">
              <Flame className="w-3.5 h-3.5" />
              {progress.studyDays.length} {progress.studyDays.length === 1 ? 'day' : 'days'}
            </div>
          </div>

          <div className="flex items-center gap-5 my-4">
            <div className="relative w-28 h-28 shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="10"
                  className="text-slate-100 dark:text-slate-800"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="text-emerald-600 dark:text-emerald-400 transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                  {readiness.overall}%
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Ready
                </span>
              </div>
            </div>

            <div className="flex-1 space-y-2 text-xs">
              <div>
                <div className="flex justify-between font-semibold text-slate-600 dark:text-slate-300 mb-0.5">
                  <span>Handbook</span>
                  <span className="tabular-nums">{progress.completedModules.length}/{HANDBOOK_MODULES.length}</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${readiness.handbookPct}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-semibold text-slate-600 dark:text-slate-300 mb-0.5">
                  <span>Signs</span>
                  <span className="tabular-nums">{progress.masteredSignIds.length}/{ROAD_SIGNS.length}</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${readiness.signsPct}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-semibold text-slate-600 dark:text-slate-300 mb-0.5">
                  <span>Question Bank</span>
                  <span className="tabular-nums">{progress.answeredCorrectIds.length}/{QUESTION_BANK.length}</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${readiness.questionsPct}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Target className="w-3.5 h-3.5 text-emerald-600" />
              Pass Target: <strong className="text-slate-800 dark:text-slate-200">16/20</strong> each part
            </span>
            <span className="tabular-nums font-semibold">{passedExams} passed</span>
          </div>
        </div>
      </div>

      {/* Quick Study Modes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('learn')}
          className="text-left p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-md transition group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-3.5">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition">
            Official MTO Guide
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            8 bite-sized handbook chapters with visual labs & quick checks.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('signs')}
          className="text-left p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md transition group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 flex items-center justify-center mb-3.5">
            <OctagonAlert className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition">
            Road Signs Studio
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            32 authentic SVG Ontario signs, 3D flashcards & speed drills.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onStartExam('quick-10')}
          className="text-left p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600 hover:shadow-md transition group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center mb-3.5">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition">
            Quick 10-Question Sprint
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            3-minute mixed warm-up (5 Road Signs + 5 Rules of the Road).
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('cheatsheet')}
          className="text-left p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-violet-400 dark:hover:border-violet-600 hover:shadow-md transition group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-400 flex items-center justify-center mb-3.5">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-violet-700 dark:group-hover:text-violet-400 transition">
            Numbers & Demerit Lab
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            Every key metre, speed, fine & point value — with memory quiz mode.
          </p>
        </button>
      </div>

      {/* Bottom Split: Study Roadmap + Recent Mock Exams */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Handbook Study Path Preview */}
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-bold text-slate-900 dark:text-white text-base">
                Official MTO Study Path
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Mapped directly to Ontario’s Official Driver’s Handbook
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              View all 8 lessons
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {HANDBOOK_MODULES.map((mod) => {
              const done = progress.completedModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onOpenModule(mod.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left transition cursor-pointer ${
                    done
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200/70 dark:border-emerald-900/60'
                      : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold ${
                      done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {done ? <CheckCircle2 className="w-4 h-4" /> : mod.order}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{mod.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {mod.readMinutes} min • {mod.examWeight} weight
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Mock Exams & Official Source Box */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 flex-1">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-slate-900 dark:text-white text-base">Recent Practice Tests</h2>
              <button
                type="button"
                onClick={() => onNavigate('exam')}
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
              >
                Exam Simulator
              </button>
            </div>

            {progress.examHistory.length === 0 ? (
              <div className="py-6 text-center rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700 px-4">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  No practice tests recorded yet
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Try a Quick 10 Sprint or Full 40-Question G1 Mock to benchmark your score.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {progress.examHistory.slice(0, 4).map((ex) => {
                  const total = ex.signsTotal + ex.rulesTotal;
                  const correct = ex.signsCorrect + ex.rulesCorrect;
                  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
                  return (
                    <div
                      key={ex.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white capitalize">
                          {ex.mode.replace('-', ' ')}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {ex.signsTotal > 0 ? `Signs ${ex.signsCorrect}/${ex.signsTotal}` : ''}
                          {ex.signsTotal > 0 && ex.rulesTotal > 0 ? ' • ' : ''}
                          {ex.rulesTotal > 0 ? `Rules ${ex.rulesCorrect}/${ex.rulesTotal}` : ''}
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold tabular-nums ${
                          ex.passed
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                            : 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300'
                        }`}
                      >
                        {pct}% {ex.passed ? 'PASS' : 'RETRY'}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-slate-900 dark:bg-slate-900/90 border border-slate-800 text-slate-100 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
              Grounded in Official Sources
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every lesson, sign, demerit value, and question is sourced from{' '}
              <strong className="text-white">The Official MTO Driver’s Handbook</strong> &amp; Ontario Highway Traffic Act (including 2025 $5,000 collision reporting update).
            </p>
            <div className="flex flex-wrap gap-3 mt-3">
              <a
                href="https://www.ontario.ca/document/official-mto-drivers-handbook"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-emerald-200"
              >
                Ontario.ca MTO Handbook <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://drivetest.ca/tests/knowledge-tests/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-sky-200"
              >
                DriveTest G1 Info <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
