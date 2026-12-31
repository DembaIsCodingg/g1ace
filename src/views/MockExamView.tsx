import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  OctagonAlert,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  XCircle,
  Zap,
} from 'lucide-react';
import type { ExamAttempt, QuizQuestion, UserProgress } from '../types/g1';
import {
  buildExamQuestions,
  evaluateExam,
  type ExamEvaluation,
  type ExamMode,
} from '../utils/examEngine';
import { RoadSignSvg } from '../components/RoadSignSvg';

interface MockExamViewProps {
  progress: UserProgress;
  pendingMode: ExamMode | null;
  onClearPendingMode: () => void;
  onRecordExam: (attempt: ExamAttempt, correctIds: string[], missedIds: string[]) => void;
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  progress,
  pendingMode,
  onClearPendingMode,
  onRecordExam,
}) => {
  const [phase, setPhase] = useState<'lobby' | 'active' | 'results'>('lobby');
  const [examMode, setExamMode] = useState<ExamMode>('full-g1');
  const [instantFeedback, setInstantFeedback] = useState<boolean>(true);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [startedAt, setStartedAt] = useState<number>(Date.now());
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [evaluation, setEvaluation] = useState<ExamEvaluation | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'missed'>('all');

  const launchExam = (mode: ExamMode, studyMode: boolean = instantFeedback) => {
    const qs = buildExamQuestions(mode, progress.missedQuestionIds);
    setExamMode(mode);
    setInstantFeedback(studyMode);
    setQuestions(qs);
    setCurrentIdx(0);
    setAnswers({});
    setStartedAt(Date.now());
    setElapsedSec(0);
    setEvaluation(null);
    setReviewFilter('all');
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (pendingMode) {
      launchExam(pendingMode, pendingMode !== 'full-g1');
      onClearPendingMode();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingMode]);

  useEffect(() => {
    if (phase !== 'active') return;
    const interval = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase, startedAt]);

  const finishExam = () => {
    const result = evaluateExam(questions, answers);
    const durationSec = Math.max(1, Math.floor((Date.now() - startedAt) / 1000));
    setEvaluation(result);
    setPhase('results');
    onRecordExam(
      {
        id: `exam-${Date.now()}`,
        dateIso: new Date().toISOString(),
        mode: examMode,
        signsCorrect: result.signsCorrect,
        signsTotal: result.signsTotal,
        rulesCorrect: result.rulesCorrect,
        rulesTotal: result.rulesTotal,
        passed: result.overallPassed,
        durationSec,
      },
      result.correctQuestionIds,
      result.missedQuestionIds
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(answers).length;
  const currentQuestion = questions[currentIdx];

  const reviewQuestions = useMemo(() => {
    if (reviewFilter === 'all') return questions;
    return questions.filter((q) => answers[q.id] !== q.correctIndex);
  }, [questions, answers, reviewFilter]);

  // =========================================================================
  // LOBBY SCREEN
  // =========================================================================
  if (phase === 'lobby') {
    return (
      <div className="space-y-6">
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
                <ShieldCheck className="w-4 h-4" />
                Authentic Ontario DriveTest Simulator
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                G1 Knowledge Exam Simulator
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-2xl">
                Mirrors the real DriveTest G1 test: <strong>40 questions</strong> split into{' '}
                <strong>20 Road Signs</strong> and <strong>20 Rules of the Road</strong>. Pass mark is{' '}
                <strong>16/20 (80%) in EACH section independently</strong> — with no time limit.
              </p>
            </div>

            {/* Feedback Mode Toggle */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 shrink-0">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Feedback Mode
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setInstantFeedback(true)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    instantFeedback
                      ? 'bg-emerald-700 text-white shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  Study Mode
                </button>
                <button
                  type="button"
                  onClick={() => setInstantFeedback(false)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    !instantFeedback
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  Strict Exam
                </button>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 max-w-[230px]">
                {instantFeedback
                  ? 'Shows official MTO explanations right after each answer.'
                  : 'Just like DriveTest — scores & explanations revealed at finish.'}
              </p>
            </div>
          </div>
        </div>

        {/* Mode Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Full G1 Mock */}
          <div className="md:col-span-2 lg:col-span-1 rounded-2xl bg-gradient-to-br from-emerald-800 to-teal-700 text-white p-6 flex flex-col justify-between shadow-md">
            <div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-bold mb-3">
                <Award className="w-3.5 h-3.5" />
                Official Format
              </span>
              <h2 className="text-xl font-extrabold">Full G1 Mock Exam</h2>
              <p className="text-xs sm:text-sm text-emerald-100 mt-1.5 leading-relaxed">
                40 questions: Part 1 (20 Road Signs) + Part 2 (20 Rules of the Road). Independent 16/20 scoring per section.
              </p>
            </div>
            <button
              type="button"
              onClick={() => launchExam('full-g1', instantFeedback)}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white text-emerald-900 font-bold text-sm hover:bg-emerald-50 transition cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Start 40-Question Exam
            </button>
          </div>

          {/* Road Signs Only */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 flex items-center justify-center mb-3">
                <OctagonAlert className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Part 1: Road Signs Only
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                20 visual SVG sign recognition questions. Pass target: 16/20 (80%).
              </p>
            </div>
            <button
              type="button"
              onClick={() => launchExam('signs-only', instantFeedback)}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm transition cursor-pointer"
            >
              Start 20-Q Signs Test
            </button>
          </div>

          {/* Rules Only */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-3">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Part 2: Rules of the Road
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                20 traffic law, right-of-way, demerit point &amp; licensing questions. Pass target: 16/20.
              </p>
            </div>
            <button
              type="button"
              onClick={() => launchExam('rules-only', instantFeedback)}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm hover:opacity-90 transition cursor-pointer"
            >
              Start 20-Q Rules Test
            </button>
          </div>

          {/* Weak Spots Drill */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 tabular-nums">
                  {progress.missedQuestionIds.length} missed saved
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Weak Spots Drill</h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Focuses on questions you previously got wrong so mistakes become guaranteed points.
              </p>
            </div>
            <button
              type="button"
              onClick={() => launchExam('weak-spots', true)}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold text-sm transition cursor-pointer"
            >
              Drill Weak Spots
            </button>
          </div>

          {/* Quick 10 */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 flex flex-col justify-between md:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 mb-1">
                  <Zap className="w-4 h-4" />
                  3-Minute Warm-Up
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Quick 10-Question Mixed Sprint
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  5 Road Signs + 5 Rules of the Road — perfect for a quick coffee-break practice session.
                </p>
              </div>
              <button
                type="button"
                onClick={() => launchExam('quick-10', true)}
                className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm transition cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                Start Quick 10
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // ACTIVE EXAM PLAYER
  // =========================================================================
  if (phase === 'active' && currentQuestion) {
    const picked = answers[currentQuestion.id];
    const hasAnswered = picked !== undefined;
    const showFeedbackNow = instantFeedback && hasAnswered;
    const progressPct = Math.round(((currentIdx + 1) / questions.length) * 100);
    const isPartTwoStart = examMode === 'full-g1' && currentIdx === 20;

    return (
      <div className="max-w-3xl mx-auto space-y-5">
        {/* Top Exam Status Bar */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span
                className={`px-2.5 py-1 rounded-full font-bold ${
                  currentQuestion.section === 'signs'
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                    : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {currentQuestion.section === 'signs' ? 'Part 1: Road Signs' : 'Part 2: Rules of the Road'}
              </span>
              <span className="font-bold text-slate-700 dark:text-slate-200 tabular-nums">
                Question {currentIdx + 1} / {questions.length}
              </span>
            </div>

            <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1 tabular-nums font-medium">
                <Clock className="w-3.5 h-3.5" />
                {formatTime(elapsedSec)}
              </span>
              <button
                type="button"
                onClick={() => setPhase('lobby')}
                className="text-xs font-semibold text-slate-500 hover:text-red-600 cursor-pointer"
              >
                Exit
              </button>
            </div>
          </div>

          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-emerald-600 rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {isPartTwoStart && (
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-4 py-3 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 font-medium">
            Part 1 (Road Signs) complete! You are now starting <strong>Part 2: Rules of the Road</strong> (20 questions).
          </div>
        )}

        {/* Question Card */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {currentQuestion.topic}
            </span>
            {currentQuestion.isOfficialSample && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-[11px] font-bold">
                <Sparkles className="w-3 h-3" />
                Official MTO Sample Question
              </span>
            )}
          </div>

          {currentQuestion.signId && (
            <div className="sign-stage-bg rounded-2xl border border-slate-200/70 dark:border-slate-800 py-7 flex items-center justify-center">
              <RoadSignSvg signId={currentQuestion.signId} className="w-36 h-36 drop-shadow-md" />
            </div>
          )}

          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
            {currentQuestion.question}
          </h2>

          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = picked === idx;
              const isCorrect = idx === currentQuestion.correctIndex;
              const letter = ['A', 'B', 'C', 'D'][idx];

              let classes =
                'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-emerald-400 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/20';

              if (showFeedbackNow) {
                if (isCorrect) {
                  classes =
                    'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-500';
                } else if (isSelected) {
                  classes =
                    'bg-red-50 dark:bg-red-950/60 border-red-400 text-red-950 dark:text-red-100';
                } else {
                  classes =
                    'bg-slate-50/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                }
              } else if (isSelected) {
                classes =
                  'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-600';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={showFeedbackNow}
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      [currentQuestion.id]: idx,
                    }))
                  }
                  className={`w-full text-left p-4 rounded-2xl border transition flex items-start gap-3.5 ${
                    showFeedbackNow ? 'cursor-default' : 'cursor-pointer'
                  } ${classes}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-extrabold ${
                      isSelected
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="flex-1 text-sm font-medium leading-relaxed pt-0.5">{opt}</span>
                  {showFeedbackNow && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {showFeedbackNow && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {showFeedbackNow && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {picked === currentQuestion.correctIndex ? 'Correct!' : 'Review This Rule'}
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {currentQuestion.explanation}
              </p>
              <a
                href={currentQuestion.mtoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline pt-1"
              >
                Source: {currentQuestion.mtoChapter} <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        {/* Navigation Footer */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
            {answeredCount} of {questions.length} answered
          </span>

          {currentIdx < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => i + 1)}
              className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold transition cursor-pointer"
            >
              Next Question →
            </button>
          ) : (
            <button
              type="button"
              onClick={finishExam}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold hover:opacity-90 transition cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" />
              Submit &amp; Score Exam
            </button>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // RESULTS & REVIEW SCREEN
  // =========================================================================
  if (phase === 'results' && evaluation) {
    const overallPct = Math.round((evaluation.totalCorrect / Math.max(1, evaluation.totalQuestions)) * 100);
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Hero Result Banner */}
        <div
          className={`rounded-3xl p-6 sm:p-8 border shadow-sm ${
            evaluation.overallPassed
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
              : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                {evaluation.overallPassed ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                )}
                <span
                  className={`text-sm font-extrabold uppercase tracking-wider ${
                    evaluation.overallPassed
                      ? 'text-emerald-800 dark:text-emerald-300'
                      : 'text-red-800 dark:text-red-300'
                  }`}
                >
                  {evaluation.overallPassed ? 'DriveTest Standard: PASSED!' : 'Not Yet Passed — Review & Retry'}
                </span>
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                {evaluation.totalCorrect} / {evaluation.totalQuestions} ({overallPct}%)
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Completed in {formatTime(elapsedSec)} • Remember: Ontario G1 requires ≥80% independently in each section.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {evaluation.missedQuestionIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => launchExam('weak-spots', true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition cursor-pointer"
                >
                  <Target className="w-4 h-4" />
                  Drill {evaluation.missedQuestionIds.length} Missed
                </button>
              )}
              <button
                type="button"
                onClick={() => launchExam(examMode, instantFeedback)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Retake
              </button>
              <button
                type="button"
                onClick={() => setPhase('lobby')}
                className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold cursor-pointer"
              >
                All Modes
              </button>
            </div>
          </div>

          {/* Independent Section Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {evaluation.signsTotal > 0 && (
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Part 1: Road Signs
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                    {evaluation.signsCorrect} / {evaluation.signsTotal}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Pass threshold: {Math.ceil(evaluation.signsTotal * 0.8)}/{evaluation.signsTotal} (80%)
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                    evaluation.signsPassed
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                  }`}
                >
                  {evaluation.signsPassed ? 'PASSED' : 'FAILED'}
                </span>
              </div>
            )}

            {evaluation.rulesTotal > 0 && (
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Part 2: Rules of the Road
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                    {evaluation.rulesCorrect} / {evaluation.rulesTotal}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Pass threshold: {Math.ceil(evaluation.rulesTotal * 0.8)}/{evaluation.rulesTotal} (80%)
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                    evaluation.rulesPassed
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                  }`}
                >
                  {evaluation.rulesPassed ? 'PASSED' : 'FAILED'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Question-by-Question Review */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Answer Review</h2>
            <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                  reviewFilter === 'all'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                All ({questions.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('missed')}
                className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                  reviewFilter === 'missed'
                    ? 'bg-white dark:bg-slate-900 text-red-600 dark:text-red-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Incorrect ({evaluation.missedQuestionIds.length})
              </button>
            </div>
          </div>

          {reviewQuestions.length === 0 ? (
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-8 text-center">
              <p className="text-base font-bold text-emerald-800 dark:text-emerald-300">
                Perfect score! Zero missed questions on this test.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {reviewQuestions.map((q) => {
                const userAns = answers[q.id];
                const isCorrect = userAns === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl bg-white dark:bg-slate-900 border p-5 space-y-3 ${
                      isCorrect
                        ? 'border-slate-200/80 dark:border-slate-800'
                        : 'border-red-200 dark:border-red-900/70'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {q.signId && (
                        <div className="shrink-0 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                          <RoadSignSvg signId={q.signId} className="w-16 h-16" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="flex items-center gap-2">
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                          )}
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {q.topic}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{q.question}</p>
                        {!isCorrect && (
                          <p className="text-xs text-red-600 dark:text-red-400">
                            Your answer:{' '}
                            <strong>{userAns !== undefined ? q.options[userAns] : 'Skipped'}</strong>
                          </p>
                        )}
                        <p className="text-xs text-emerald-700 dark:text-emerald-400">
                          Correct answer: <strong>{q.options[q.correctIndex]}</strong>
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 pt-1 leading-relaxed">
                          {q.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
};
