import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Layers,
  LayoutGrid,
  Lightbulb,
  RotateCcw,
  Search,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { ROAD_SIGNS, SIGN_CATEGORY_META } from '../data/roadSigns';
import { RoadSignSvg } from '../components/RoadSignSvg';
import type { RoadSign, SignCategory, UserProgress } from '../types/g1';
import type { ExamMode } from '../utils/examEngine';

interface SignsStudioViewProps {
  progress: UserProgress;
  onMarkSignMastered: (signId: string, mastered: boolean) => void;
  onStartSignsQuiz: (mode: ExamMode) => void;
}

export const SignsStudioView: React.FC<SignsStudioViewProps> = ({
  progress,
  onMarkSignMastered,
  onStartSignsQuiz,
}) => {
  const [subMode, setSubMode] = useState<'browse' | 'flashcards'>('browse');
  const [selectedCategory, setSelectedCategory] = useState<SignCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSign, setSelectedSign] = useState<RoadSign | null>(null);

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const filteredSigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ROAD_SIGNS.filter((sign) => {
      if (selectedCategory !== 'all' && sign.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        sign.name.toLowerCase().includes(q) ||
        sign.summary.toLowerCase().includes(q) ||
        sign.shape.toLowerCase().includes(q) ||
        sign.color.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  // Spaced-repetition ordering for flashcards: weak -> unseen -> mastered
  const flashcardDeck = useMemo(() => {
    const base =
      selectedCategory === 'all'
        ? ROAD_SIGNS
        : ROAD_SIGNS.filter((s) => s.category === selectedCategory);
    const weakSet = new Set(progress.weakSignIds);
    const masteredSet = new Set(progress.masteredSignIds);
    return [...base].sort((a, b) => {
      const score = (id: string) => (weakSet.has(id) ? 0 : masteredSet.has(id) ? 2 : 1);
      return score(a.id) - score(b.id);
    });
  }, [selectedCategory, progress.weakSignIds, progress.masteredSignIds]);

  const currentCard = flashcardDeck[cardIndex % Math.max(1, flashcardDeck.length)];

  useEffect(() => {
    if (subMode !== 'flashcards') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === '1' && isFlipped && currentCard) {
        onMarkSignMastered(currentCard.id, false);
        setIsFlipped(false);
        setCardIndex((i) => (i + 1) % flashcardDeck.length);
      } else if (e.key === '2' && isFlipped && currentCard) {
        onMarkSignMastered(currentCard.id, true);
        setIsFlipped(false);
        setCardIndex((i) => (i + 1) % flashcardDeck.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [subMode, isFlipped, currentCard, flashcardDeck.length, onMarkSignMastered]);

  const masteredCount = progress.masteredSignIds.length;
  const categories = Object.keys(SIGN_CATEGORY_META) as SignCategory[];

  return (
    <div className="space-y-6">
      {/* Studio Header */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              Part 1 of the G1 Exam (20 Questions)
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 tabular-nums">
              {masteredCount}/{ROAD_SIGNS.length} Mastered
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Ontario Road Signs Studio
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Learn every official MTO sign shape, colour, and test trap with interactive 3D flashcards.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setSubMode('browse')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                subMode === 'browse'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Browse ({ROAD_SIGNS.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setSubMode('flashcards');
                setCardIndex(0);
                setIsFlipped(false);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                subMode === 'flashcards'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Flashcards
            </button>
          </div>

          <button
            type="button"
            onClick={() => onStartSignsQuiz('signs-only')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition shadow-sm cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            Take 20-Q Signs Test
          </button>
        </div>
      </div>

      {/* Category Filter Pills + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setCardIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400'
            }`}
          >
            All Signs ({ROAD_SIGNS.length})
          </button>
          {categories.map((cat) => {
            const count = ROAD_SIGNS.filter((s) => s.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setCardIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-400'
                }`}
              >
                {SIGN_CATEGORY_META[cat].shortLabel} ({count})
              </button>
            );
          })}
        </div>

        {subMode === 'browse' && (
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search signs, shapes..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        )}
      </div>

      {/* Category Explanation Strip */}
      {selectedCategory !== 'all' && (
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 px-4 py-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-white">
            {SIGN_CATEGORY_META[selectedCategory].label}:{' '}
          </strong>
          {SIGN_CATEGORY_META[selectedCategory].description}
        </div>
      )}

      {/* BROWSE GRID */}
      {subMode === 'browse' ? (
        filteredSigns.length === 0 ? (
          <div className="text-center py-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              No road signs matched "{searchQuery}".
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredSigns.map((sign) => {
              const isMastered = progress.masteredSignIds.includes(sign.id);
              const meta = SIGN_CATEGORY_META[sign.category];
              return (
                <div
                  key={sign.id}
                  onClick={() => setSelectedSign(sign)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedSign(sign);
                    }
                  }}
                  className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-md transition overflow-hidden flex flex-col cursor-pointer"
                >
                  <div className="sign-stage-bg p-6 flex items-center justify-center relative border-b border-slate-100 dark:border-slate-800">
                    <RoadSignSvg
                      signId={sign.id}
                      className="w-24 h-24 drop-shadow-sm group-hover:scale-105 transition-transform duration-200"
                    />
                    {isMastered && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3" />
                        Known
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <span
                        className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border mb-1.5 ${meta.colorBadge}`}
                      >
                        {meta.shortLabel}
                      </span>
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                        {sign.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                        {sign.summary}
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
                      <span>{sign.shape}</span>
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400 group-hover:underline">
                        Details →
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* 3D FLASHCARD DECK */
        currentCard && (
          <div className="max-w-xl mx-auto space-y-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span>
                Card {(cardIndex % flashcardDeck.length) + 1} of {flashcardDeck.length} • Weak signs prioritized
              </span>
              <span className="hidden sm:inline">Shortcuts: Space to flip • 1 Practice • 2 Got It</span>
            </div>

            <div
              className="perspective-1000 cursor-pointer"
              onClick={() => setIsFlipped((f) => !f)}
            >
              <div
                className={`relative w-full min-h-[370px] transition-transform duration-500 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* FRONT */}
                <div className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 shadow-lg p-8 flex flex-col items-center justify-between sign-stage-bg">
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/90 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    What does this sign mean?
                  </span>
                  <RoadSignSvg signId={currentCard.id} className="w-44 h-44 drop-shadow-md" />
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Click card or press Space to reveal answer
                  </p>
                </div>

                {/* BACK */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-white dark:bg-slate-900 border-2 border-emerald-500 dark:border-emerald-600 shadow-lg p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                          SIGN_CATEGORY_META[currentCard.category].colorBadge
                        }`}
                      >
                        {SIGN_CATEGORY_META[currentCard.category].label}
                      </span>
                      <span className="text-xs font-medium text-slate-400">{currentCard.shape}</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      {currentCard.name}
                    </h2>
                    <p className="text-sm text-slate-700 dark:text-slate-200 mt-2 leading-relaxed">
                      {currentCard.summary}
                    </p>
                    <div className="mt-4 p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        What You Must Do
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 mt-0.5">
                        {currentCard.whatToDo}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-700 dark:text-slate-200">{currentCard.testTip}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Rating Controls */}
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onMarkSignMastered(currentCard.id, false);
                  setIsFlipped(false);
                  setCardIndex((i) => (i + 1) % flashcardDeck.length);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-sm font-bold hover:bg-amber-100 dark:hover:bg-amber-950 transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Need Practice (1)
              </button>
              <button
                type="button"
                onClick={() => {
                  onMarkSignMastered(currentCard.id, true);
                  setIsFlipped(false);
                  setCardIndex((i) => (i + 1) % flashcardDeck.length);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold transition shadow-sm cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Got It! (2)
              </button>
            </div>
          </div>
        )
      )}

      {/* Detail Modal */}
      {selectedSign && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedSign(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sign-stage-bg p-7 flex items-center justify-center relative border-b border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setSelectedSign(null)}
                aria-label="Close sign details"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/90 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <RoadSignSvg signId={selectedSign.id} className="w-36 h-36 drop-shadow-md" />
            </div>

            <div className="p-6 space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                      SIGN_CATEGORY_META[selectedSign.category].colorBadge
                    }`}
                  >
                    {SIGN_CATEGORY_META[selectedSign.category].label}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {selectedSign.shape} • {selectedSign.color}
                  </span>
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {selectedSign.name}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {selectedSign.summary}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Required Driver Action
                </p>
                <p className="text-sm text-slate-800 dark:text-slate-200 mt-0.5">
                  {selectedSign.whatToDo}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    G1 Exam Tip
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 mt-0.5">
                    {selectedSign.testTip}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <a
                  href={selectedSign.mtoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                >
                  Official MTO: {selectedSign.mtoSection} <ExternalLink className="w-3 h-3" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    const known = progress.masteredSignIds.includes(selectedSign.id);
                    onMarkSignMastered(selectedSign.id, !known);
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    progress.masteredSignIds.includes(selectedSign.id)
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                      : 'bg-emerald-700 text-white hover:bg-emerald-800'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {progress.masteredSignIds.includes(selectedSign.id)
                    ? 'Marked as Mastered'
                    : 'Mark as Mastered'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
