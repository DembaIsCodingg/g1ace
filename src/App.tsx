import React, { useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  FileSpreadsheet,
  Home,
  Moon,
  OctagonAlert,
  RotateCcw,
  Sun,
} from 'lucide-react';
import type { AppTab } from './types/g1';
import { useUserProgress } from './hooks/useUserProgress';
import { computeReadinessScore, type ExamMode } from './utils/examEngine';
import { HANDBOOK_MODULES } from './data/handbookModules';
import { DashboardView } from './views/DashboardView';
import { LearnView } from './views/LearnView';
import { SignsStudioView } from './views/SignsStudioView';
import { MockExamView } from './views/MockExamView';
import { CheatSheetView } from './views/CheatSheetView';

const NAV_ITEMS: Array<{ id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'dashboard', label: 'Home', icon: Home },
  { id: 'learn', label: 'Handbook', icon: BookOpen },
  { id: 'signs', label: 'Road Signs', icon: OctagonAlert },
  { id: 'exam', label: 'Mock Exam', icon: ClipboardCheck },
  { id: 'cheatsheet', label: 'Cheat Sheet', icon: FileSpreadsheet },
];

export function App() {
  const {
    progress,
    toggleModuleComplete,
    markSignMastered,
    recordQuestionOutcome,
    recordExamAttempt,
    toggleDarkMode,
    resetProgress,
  } = useUserProgress();

  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [activeModuleId, setActiveModuleId] = useState<string>(HANDBOOK_MODULES[0].id);
  const [pendingExamMode, setPendingExamMode] = useState<ExamMode | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const readiness = computeReadinessScore(progress);

  const handleOpenModule = (moduleId: string) => {
    setActiveModuleId(moduleId);
    setActiveTab('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartExam = (mode: ExamMode) => {
    setPendingExamMode(mode);
    setActiveTab('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8faf9] dark:bg-[#090d12] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-extrabold text-sm tracking-tight shadow-sm ring-2 ring-emerald-700/20 group-hover:scale-105 transition">
              G1
            </div>
            <div className="text-left">
              <div className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white leading-none">
                G1Ace
              </div>
              <div className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 tracking-wide uppercase mt-0.5">
                Ontario MTO Study
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 dark:bg-slate-900 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-800">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-900 text-xs font-bold text-emerald-800 dark:text-emerald-300 tabular-nums">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {readiness.overall}% Ready
            </div>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              {progress.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-12">
        {activeTab === 'dashboard' && (
          <DashboardView
            progress={progress}
            onNavigate={setActiveTab}
            onOpenModule={handleOpenModule}
            onStartExam={handleStartExam}
          />
        )}

        {activeTab === 'learn' && (
          <LearnView
            progress={progress}
            activeModuleId={activeModuleId}
            onSelectModule={setActiveModuleId}
            onToggleComplete={toggleModuleComplete}
            onRecordAnswer={recordQuestionOutcome}
          />
        )}

        {activeTab === 'signs' && (
          <SignsStudioView
            progress={progress}
            onMarkSignMastered={markSignMastered}
            onStartSignsQuiz={handleStartExam}
          />
        )}

        {activeTab === 'exam' && (
          <MockExamView
            progress={progress}
            pendingMode={pendingExamMode}
            onClearPendingMode={() => setPendingExamMode(null)}
            onRecordExam={recordExamAttempt}
          />
        )}

        {activeTab === 'cheatsheet' && <CheatSheetView />}
      </main>

      {/* Footer */}
      <footer className="hidden md:block border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            <strong>G1Ace</strong> — Independent study platform grounded in{' '}
            <a
              href="https://www.ontario.ca/document/official-mto-drivers-handbook"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-emerald-700 dark:hover:text-emerald-400"
            >
              The Official MTO Driver’s Handbook (Ontario.ca)
            </a>
            . Not affiliated with DriveTest or the Government of Ontario.
          </p>

          <div className="flex items-center gap-3">
            {confirmReset ? (
              <div className="flex items-center gap-2">
                <span className="text-red-600 dark:text-red-400 font-semibold">Reset all progress?</span>
                <button
                  type="button"
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                  }}
                  className="px-2 py-0.5 rounded bg-red-600 text-white font-bold cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1 hover:text-red-600 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Progress
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 flex items-center justify-around">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[10px] font-bold transition cursor-pointer ${
                active
                  ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/40'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
