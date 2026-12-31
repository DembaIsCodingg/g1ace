import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Hash,
  Lightbulb,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { HANDBOOK_MODULES } from '../data/handbookModules';
import { QUESTION_BANK } from '../data/questions';
import type { UserProgress } from '../types/g1';
import {
  DemeritLookupWidget,
  G1G2CompareWidget,
  HillParkingWidget,
} from '../components/InteractiveWidgets';

interface LearnViewProps {
  progress: UserProgress;
  activeModuleId: string;
  onSelectModule: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
}

export const LearnView: React.FC<LearnViewProps> = ({
  progress,
  activeModuleId,
  onSelectModule,
  onToggleComplete,
  onRecordAnswer,
}) => {
  const [quickAnswers, setQuickAnswers] = useState<Record<string, number>>({});

  const activeIndex = Math.max(
    0,
    HANDBOOK_MODULES.findIndex((m) => m.id === activeModuleId)
  );
  const currentModule = HANDBOOK_MODULES[activeIndex] ?? HANDBOOK_MODULES[0];
  const isCompleted = progress.completedModules.includes(currentModule.id);

  const quickCheckQuestions = currentModule.quickCheckQuestionIds
    .map((id) => QUESTION_BANK.find((q) => q.id === id))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));

  const handleSelectQuickAnswer = (qId: string, optionIdx: number, correctIdx: number) => {
    if (quickAnswers[qId] !== undefined) return;
    setQuickAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
    onRecordAnswer(qId, optionIdx === correctIdx);
  };

  const goToModule = (idx: number) => {
    const target = HANDBOOK_MODULES[idx];
    if (target) {
      onSelectModule(target.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const calloutStyle = (type: 'tip' | 'warning' | 'number' | 'rule') => {
    switch (type) {
      case 'warning':
        return {
          wrap: 'bg-red-50/80 dark:bg-red-950/30 border-red-200 dark:border-red-900',
          icon: <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />,
          title: 'text-red-900 dark:text-red-200',
        };
      case 'number':
        return {
          wrap: 'bg-blue-50/80 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900',
          icon: <Hash className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />,
          title: 'text-blue-900 dark:text-blue-200',
        };
      case 'rule':
        return {
          wrap: 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900',
          icon: <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />,
          title: 'text-emerald-900 dark:text-emerald-200',
        };
      default:
        return {
          wrap: 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900',
          icon: <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />,
          title: 'text-amber-900 dark:text-amber-200',
        };
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Module List Sidebar */}
      <aside className="lg:col-span-4 xl:col-span-3 space-y-2">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 sticky top-20">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Official MTO Chapters
            </h2>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {progress.completedModules.length}/{HANDBOOK_MODULES.length} done
            </span>
          </div>

          <div className="space-y-1.5">
            {HANDBOOK_MODULES.map((mod) => {
              const active = mod.id === currentModule.id;
              const done = progress.completedModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectModule(mod.id)}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
                    active
                      ? 'bg-emerald-700 text-white shadow-sm'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold ${
                      active
                        ? 'bg-white/20 text-white'
                        : done
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : mod.order}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold truncate">{mod.title}</p>
                    <p
                      className={`text-[11px] truncate ${
                        active ? 'text-emerald-100' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {mod.readMinutes} min • {mod.examWeight}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Lesson Content */}
      <article className="lg:col-span-8 xl:col-span-9 space-y-6">
        {/* Header Card */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                Module {currentModule.order} of {HANDBOOK_MODULES.length}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <Clock className="w-3.5 h-3.5" />
                {currentModule.readMinutes} min read
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300">
                {currentModule.examWeight} Exam Weight
              </span>
            </div>

            <a
              href={currentModule.mtoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Official MTO: {currentModule.mtoChapterTitle}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {currentModule.title}
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-2 text-sm sm:text-base">
            {currentModule.subtitle}
          </p>

          {/* Key Takeaways Box */}
          <div className="mt-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 p-4 sm:p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2.5">
              3-Point Memory Summary
            </p>
            <ul className="space-y-2">
              {currentModule.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lesson Sections */}
        {currentModule.sections.map((sec, idx) => {
          const style = sec.callout ? calloutStyle(sec.callout.type) : null;
          return (
            <section
              key={idx}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-4"
            >
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {sec.heading}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{sec.summary}</p>
              </div>

              <ul className="space-y-2.5">
                {sec.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0 mt-2" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {sec.callout && style && (
                <div className={`rounded-xl border p-4 flex items-start gap-3 ${style.wrap}`}>
                  {style.icon}
                  <div>
                    <p className={`text-xs font-bold uppercase tracking-wide ${style.title}`}>
                      {sec.callout.title}
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-200 mt-0.5 leading-relaxed">
                      {sec.callout.text}
                    </p>
                  </div>
                </div>
              )}
            </section>
          );
        })}

        {/* Interactive Visual Lab (when present for this module) */}
        {currentModule.interactiveWidget === 'hill-parking' && <HillParkingWidget />}
        {currentModule.interactiveWidget === 'demerit-lookup' && <DemeritLookupWidget />}
        {currentModule.interactiveWidget === 'g1-g2-compare' && <G1G2CompareWidget />}

        {/* Inline 3-Question Quick Check */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Quick Knowledge Check
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Lock in what you just learned with 3 real G1-style questions from this chapter.
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
              {quickCheckQuestions.length} Questions
            </span>
          </div>

          <div className="space-y-4">
            {quickCheckQuestions.map((q, qIdx) => {
              const picked = quickAnswers[q.id];
              const answered = picked !== undefined;
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 space-y-3"
                >
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const isPicked = picked === oIdx;
                      let btnStyle =
                        'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-400';
                      if (answered) {
                        if (isCorrect) {
                          btnStyle =
                            'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                        } else if (isPicked) {
                          btnStyle =
                            'bg-red-50 dark:bg-red-950/60 border-red-400 text-red-900 dark:text-red-200';
                        } else {
                          btnStyle =
                            'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={answered}
                          onClick={() => handleSelectQuickAnswer(q.id, oIdx, q.correctIndex)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-3 transition ${
                            answered ? 'cursor-default' : 'cursor-pointer'
                          } ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {answered && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {answered && isPicked && !isCorrect && (
                            <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong className="text-slate-900 dark:text-white">Official MTO Explanation: </strong>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Completion & Navigation Bar */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => goToModule(activeIndex - 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </button>

          <button
            type="button"
            onClick={() => onToggleComplete(currentModule.id)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
              isCompleted
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Module Completed' : 'Mark Lesson Complete'}
          </button>

          <button
            type="button"
            disabled={activeIndex >= HANDBOOK_MODULES.length - 1}
            onClick={() => {
              if (!isCompleted) onToggleComplete(currentModule.id);
              goToModule(activeIndex + 1);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold hover:opacity-90 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            Next Lesson
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </article>
    </div>
  );
};
