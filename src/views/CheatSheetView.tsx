import React, { useState } from 'react';
import {
  CheckSquare,
  Eye,
  EyeOff,
  Hash,
  Shapes,
  ShieldAlert,
  Square,
} from 'lucide-react';
import {
  CHEAT_NUMBERS,
  SHAPE_DECODER,
  TEST_DAY_CHECKLIST,
} from '../data/cheatSheetData';
import { DemeritLookupWidget } from '../components/InteractiveWidgets';
import { RoadSignSvg } from '../components/RoadSignSvg';
import type { CheatNumberItem } from '../types/g1';

export const CheatSheetView: React.FC = () => {
  const [quizMode, setQuizMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [categoryFilter, setCategoryFilter] = useState<CheatNumberItem['category'] | 'All'>('All');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const categories: Array<CheatNumberItem['category'] | 'All'> = [
    'All',
    'Licensing',
    'Distances',
    'Speed & Stopping',
    'Penalties & Reporting',
  ];

  const visibleNumbers =
    categoryFilter === 'All'
      ? CHEAT_NUMBERS
      : CHEAT_NUMBERS.filter((n) => n.category === categoryFilter);

  const toggleReveal = (id: string) => {
    if (!quizMode) return;
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
            High-Yield Exam Cram Sheet
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-0.5">
            Numbers, Demerits &amp; Test Day Lab
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Every key distance, speed limit, curfew, and demerit point tested on the Ontario G1 exam.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setQuizMode((q) => !q);
            setRevealedIds({});
          }}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer shrink-0 ${
            quizMode
              ? 'bg-violet-700 text-white shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          {quizMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          {quizMode ? 'Memory Quiz ON (Click Cards)' : 'Hide Numbers (Quiz Me!)'}
        </button>
      </div>

      {/* SECTION 1: CRITICAL ONTARIO NUMBERS */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Hash className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Critical Ontario G1 Numbers
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {visibleNumbers.map((item) => {
            const hidden = quizMode && !revealedIds[item.id];
            return (
              <div
                key={item.id}
                onClick={() => toggleReveal(item.id)}
                className={`rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 flex flex-col justify-between transition ${
                  quizMode ? 'cursor-pointer hover:border-violet-400' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                      {item.mtoSection}
                    </span>
                  </div>
                  <div
                    className={`text-xl font-extrabold tabular-nums transition ${
                      hidden
                        ? 'bg-violet-100 dark:bg-violet-950/70 text-transparent select-none rounded-lg px-2 py-0.5 inline-block'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {hidden ? 'Tap to Reveal' : item.value}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1.5">
                    {item.label}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
                {hidden && (
                  <p className="text-[11px] font-bold text-violet-600 dark:text-violet-400 mt-2">
                    Click to reveal answer →
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: SHAPE & COLOUR DECODER */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Shapes className="w-5 h-5 text-blue-700 dark:text-blue-400" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Sign Shape &amp; Colour Decoder
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SHAPE_DECODER.map((item) => (
            <div
              key={item.shape}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 flex items-center gap-3.5"
            >
              <RoadSignSvg signId={item.exampleSignId} className="w-14 h-14 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-slate-900 dark:text-white">{item.shape}</p>
                <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  {item.color}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                  {item.meaning}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: DEMERIT POINTS & ESCALATING SANCTIONS */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-600 dark:text-red-400" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Demerit Points &amp; Novice Sanctions
          </h2>
        </div>
        <DemeritLookupWidget />
      </section>

      {/* SECTION 4: DRIVETEST DAY CHECKLIST */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            DriveTest G1 Test-Day Checklist
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tap items to check them off before heading to your Ontario DriveTest centre.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {TEST_DAY_CHECKLIST.map((item) => {
            const checked = Boolean(checkedItems[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setCheckedItems((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                }
                className={`text-left p-4 rounded-2xl border flex items-start gap-3 transition cursor-pointer ${
                  checked
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                    : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-800 hover:border-emerald-400'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <p
                    className={`text-sm font-bold ${
                      checked
                        ? 'text-emerald-900 dark:text-emerald-200 line-through'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
