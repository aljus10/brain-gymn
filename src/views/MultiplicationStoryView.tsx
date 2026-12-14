import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
  RefreshCw,
  Sparkles,
  Timer,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  getMathStoryFact,
  NUMBER_PEG_CHARACTERS,
  TRICKY_MATH_DECK,
  type MathStoryFact,
} from '../data/multiplicationStories';
import { useAtlas } from '../store/useAtlasStore';
import { useHorizontalSwipe } from '../hooks/useHorizontalSwipe';

type MathTab = 'story' | 'matrix' | 'speed';

export function MultiplicationStoryView() {
  const { state, setMathHook, toggleMathMastered } = useAtlas();
  const [tab, setTab] = useState<MathTab>('story');
  const [deckIdx, setDeckIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [castOpenMobile, setCastOpenMobile] = useState(false);

  // Matrix selection
  const [selectedCell, setSelectedCell] = useState<{ a: number; b: number }>({ a: 7, b: 8 });

  // Speed drill state
  const [drillScope, setDrillScope] = useState<'tricky' | 'full'>('tricky');
  const [drillFact, setDrillFact] = useState<MathStoryFact>(TRICKY_MATH_DECK[0]);
  const [drillInput, setDrillInput] = useState('');
  const [drillHint, setDrillHint] = useState(false);
  const [drillStats, setDrillStats] = useState({ correct: 0, attempts: 0, streak: 0 });
  const [drillStatus, setDrillStatus] = useState<'idle' | 'ok' | 'miss'>('idle');

  const activeStory = TRICKY_MATH_DECK[deckIdx] || TRICKY_MATH_DECK[0];
  const charA = NUMBER_PEG_CHARACTERS[activeStory.a];
  const charB = NUMBER_PEG_CHARACTERS[activeStory.b];

  const storySwipe = useHorizontalSwipe(
    () => {
      setIsPlaying(false);
      setDeckIdx((i) => Math.min(TRICKY_MATH_DECK.length - 1, i + 1));
    },
    () => {
      setIsPlaying(false);
      setDeckIdx((i) => Math.max(0, i - 1));
    },
    tab !== 'story',
  );

  useEffect(() => {
    if (!isPlaying || tab !== 'story') return;
    const t = window.setInterval(() => {
      setDeckIdx((prev) => {
        if (prev >= TRICKY_MATH_DECK.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 4200);
    return () => window.clearInterval(t);
  }, [isPlaying, tab]);

  const pickNextDrillFact = (scope: 'tricky' | 'full') => {
    if (scope === 'tricky') {
      const next = TRICKY_MATH_DECK[Math.floor(Math.random() * TRICKY_MATH_DECK.length)];
      setDrillFact(next);
    } else {
      const a = 2 + Math.floor(Math.random() * 11);
      const b = 2 + Math.floor(Math.random() * 11);
      setDrillFact(getMathStoryFact(a, b));
    }
    setDrillInput('');
    setDrillHint(false);
    setDrillStatus('idle');
  };

  const handleDrillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(drillInput.trim());
    if (!drillInput.trim() || Number.isNaN(numeric)) return;
    if (numeric === drillFact.product) {
      setDrillStatus('ok');
      setDrillStats((s) => ({ correct: s.correct + 1, attempts: s.attempts + 1, streak: s.streak + 1 }));
      if (!state.mathMastered.includes(drillFact.key)) {
        toggleMathMastered(drillFact.key);
      }
      window.setTimeout(() => pickNextDrillFact(drillScope), 550);
    } else {
      setDrillStatus('miss');
      setDrillHint(true);
      setDrillStats((s) => ({ ...s, attempts: s.attempts + 1, streak: 0 }));
    }
  };

  const matrixFact = getMathStoryFact(selectedCell.a, selectedCell.b);

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <header className="atlas-sheet flex flex-col gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-[21px] font-extrabold text-[#131C2B] sm:text-[26px]">
            Multiplication Table — Peg Story Mode
          </h1>
          <p className="mt-1 text-[13px] text-[#42526B] sm:text-[14px]">
            Replace rote chanting with colliding visual peg characters + Major System locks ·{' '}
            <span className="tabular font-mono font-bold text-[#1D5FD6]">
              {state.mathMastered.length} FACTS MASTERED
            </span>
          </p>
        </div>

        <div className="grid shrink-0 grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2" role="tablist" aria-label="Multiplication views">
          {(
            [
              { id: 'story', label: 'Stories', desktopLabel: 'Story Theater' },
              { id: 'matrix', label: '12×12', desktopLabel: '12 × 12 Matrix' },
              { id: 'speed', label: 'Sprint', desktopLabel: 'Speed Drill' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => {
                setTab(t.id);
                setIsPlaying(false);
              }}
              className={`atlas-press min-h-[42px] rounded-[8px] px-2.5 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
                tab === t.id
                  ? 'bg-[#1D5FD6] text-white'
                  : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B] hover:bg-[#E7ECF4]'
              }`}
            >
              <span className="sm:hidden">{t.label}</span>
              <span className="hidden sm:inline">{t.desktopLabel}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Visual Number Peg Cast Strip (Collapsible on mobile so Story Theater lands above the fold) */}
      <section className="atlas-sheet px-4 py-3 sm:px-5 sm:py-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[13.5px] font-bold text-[#131C2B] sm:text-[14px]">
            Number Peg Cast (2–12 Visual Characters)
          </h2>
          <span className="hidden font-mono text-[11px] text-[#52637A] md:inline">SHAPE-BASED ANCHORS</span>
          <button
            type="button"
            onClick={() => setCastOpenMobile((v) => !v)}
            aria-expanded={castOpenMobile}
            className="atlas-press inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-md border border-[#C8D4E4] bg-[#F3F5F8] px-2.5 py-1 font-mono text-[11px] font-bold whitespace-nowrap text-[#1D5FD6] md:hidden"
          >
            {castOpenMobile ? 'Hide Cast' : 'View Cast'}
            {castOpenMobile ? <ChevronUp size={13} strokeWidth={2.2} absoluteStrokeWidth /> : <ChevronDown size={13} strokeWidth={2.2} absoluteStrokeWidth />}
          </button>
        </div>

        <div className={`mt-3 grid-cols-3 gap-2 sm:grid-cols-6 xl:grid-cols-11 ${castOpenMobile ? 'grid' : 'hidden md:grid'}`}>
          {Object.values(NUMBER_PEG_CHARACTERS).map((peg) => (
            <div key={peg.n} className="rounded-[7px] border border-[#DCE4F0] bg-[#F8FAFC] px-1.5 py-2 text-center">
              <div className="tabular font-mono text-[14px] font-extrabold text-[#D94826]">{peg.n}</div>
              <div className="mt-0.5 text-[11px] leading-tight font-bold text-[#131C2B]">{peg.character}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TAB 1: ANIMATED STORY COLLISION THEATER */}
      {tab === 'story' && (
        <section {...storySwipe} className="atlas-blueprint p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[18px] font-extrabold text-white sm:text-[20px]">
                Tricky Multiplication Stories ({deckIdx + 1} / {TRICKY_MATH_DECK.length})
              </h2>
              <p className="mt-0.5 text-[13px] text-[#A9C2E6] sm:text-[13.5px]">
                Watch two peg characters collide into the Major System answer object. Swipe left/right on phone.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (deckIdx >= TRICKY_MATH_DECK.length - 1) setDeckIdx(0);
                setIsPlaying((p) => !p);
              }}
              className="atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[7px] bg-[#D94826] px-4 py-2 text-[13px] font-bold text-white hover:bg-[#B83A1C] sm:min-h-0"
            >
              {isPlaying ? <Pause size={14} strokeWidth={2.2} absoluteStrokeWidth /> : <Play size={14} strokeWidth={2.2} absoluteStrokeWidth />}
              {isPlaying ? 'Pause Theater' : 'Play All Stories'}
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeStory.key}
              initial={{ opacity: 0, transform: 'translateY(10px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              exit={{ opacity: 0, transform: 'translateY(-10px)' }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="mt-4 rounded-[10px] border border-[#2C4B7E] bg-[#0D1B33] p-4 sm:mt-6 sm:p-6"
            >
              {/* Compact Horizontal 3-Node Equation Collision Stage on phone AND desktop */}
              <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5 sm:gap-3 md:gap-4">
                <motion.div
                  initial={{ opacity: 0, transform: 'translateX(-12px)' }}
                  animate={{ opacity: 1, transform: 'translateX(0px)' }}
                  transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                  className="min-w-0 rounded-[9px] border border-[#3B62A1] bg-[#162C52] px-1.5 py-3 text-center sm:p-4"
                >
                  <div className="tabular font-mono text-[24px] leading-none font-extrabold text-white sm:text-[36px]">
                    {activeStory.a}
                  </div>
                  <div className="mt-1 truncate font-display text-[11px] font-bold text-[#95BDFB] sm:text-[15px]">
                    {charA?.character}
                  </div>
                  <div className="mt-0.5 hidden text-[11.5px] text-[#A9C2E6] md:block">{charA?.shapeCue}</div>
                </motion.div>

                <div className="text-center">
                  <span className="inline-block rounded-md bg-[#D94826] px-1.5 py-1 font-mono text-[11px] font-extrabold text-white md:px-3 md:py-1.5 md:text-[12px]">
                    ×<span className="hidden md:inline"> {activeStory.actionVerb}</span>
                  </span>
                </div>

                <motion.div
                  initial={{ opacity: 0, transform: 'translateX(12px)' }}
                  animate={{ opacity: 1, transform: 'translateX(0px)' }}
                  transition={{ duration: 0.28, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
                  className="min-w-0 rounded-[9px] border border-[#3B62A1] bg-[#162C52] px-1.5 py-3 text-center sm:p-4"
                >
                  <div className="tabular font-mono text-[24px] leading-none font-extrabold text-white sm:text-[36px]">
                    {activeStory.b}
                  </div>
                  <div className="mt-1 truncate font-display text-[11px] font-bold text-[#95BDFB] sm:text-[15px]">
                    {charB?.character}
                  </div>
                  <div className="mt-0.5 hidden text-[11.5px] text-[#A9C2E6] md:block">{charB?.shapeCue}</div>
                </motion.div>

                <div className="text-center font-mono text-[16px] font-bold text-[#7DA2D9] sm:text-[22px]">=</div>

                <motion.div
                  initial={{ opacity: 0, transform: 'scale(0.95)' }}
                  animate={{ opacity: 1, transform: 'scale(1)' }}
                  transition={{ duration: 0.26, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
                  className="min-w-0 rounded-[9px] border border-[#1D5FD6] bg-[#1D5FD6]/28 px-1.5 py-3 text-center sm:p-4"
                >
                  <div className="tabular font-mono text-[24px] leading-none font-extrabold text-white sm:text-[38px]">
                    {activeStory.product}
                  </div>
                  <div className="mt-1 truncate font-mono text-[10px] font-bold text-[#FF9B80] sm:text-[12px]">
                    {activeStory.majorPeg}
                  </div>
                </motion.div>
              </div>

              {/* Action verb badge on mobile directly bridging the stage & story */}
              <div className="mt-3 flex flex-wrap items-center gap-2 md:hidden">
                <span className="shrink-0 rounded bg-[#D94826] px-2 py-0.5 font-mono text-[10.5px] font-bold whitespace-nowrap text-white">
                  ACTION · {activeStory.actionVerb}
                </span>
                <span className="font-mono text-[11px] text-[#A9C2E6]">
                  {charA?.character} × {charB?.character}
                </span>
              </div>

              {/* Vivid Story Narrative */}
              <div className="mt-4 rounded-[8px] border border-[#284573] bg-[#132544] p-4 sm:mt-6 sm:p-5">
                <p className="text-[16.5px] leading-[1.55] font-medium text-[#F4F8FF] sm:text-[18px] sm:leading-[1.6]">
                  {state.mathCustomHooks[activeStory.key] || activeStory.storyScene}
                </p>

                <div className="mt-4">
                  <label htmlFor="custom-math-hook" className="block text-[12px] font-semibold text-[#A9C2E6]">
                    Customize your own story image for {activeStory.a} × {activeStory.b} = {activeStory.product}:
                  </label>
                  <input
                    id="custom-math-hook"
                    type="text"
                    value={state.mathCustomHooks[activeStory.key] || ''}
                    onChange={(e) => setMathHook(activeStory.key, e.target.value)}
                    placeholder="Type a personal absurd scene to override the default story..."
                    className="mt-1.5 w-full rounded-[7px] border border-[#345894] bg-[#0D1A30] px-3.5 py-2 text-[16px] text-white placeholder:text-[#7D9CC7] sm:text-[13.5px]"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
                <div className="grid grid-cols-2 gap-2 sm:flex">
                  <button
                    type="button"
                    disabled={deckIdx === 0}
                    onClick={() => {
                      setIsPlaying(false);
                      setDeckIdx((i) => Math.max(0, i - 1));
                    }}
                    className="atlas-press inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[7px] border border-[#345894] bg-[#172B4D] px-3.5 py-2 text-[13.5px] font-semibold text-white disabled:opacity-40 sm:min-h-0 sm:text-[13px]"
                  >
                    <ArrowLeft size={14} strokeWidth={2} absoluteStrokeWidth />
                    Prev
                  </button>
                  <button
                    type="button"
                    disabled={deckIdx === TRICKY_MATH_DECK.length - 1}
                    onClick={() => {
                      setIsPlaying(false);
                      setDeckIdx((i) => Math.min(TRICKY_MATH_DECK.length - 1, i + 1));
                    }}
                    className="atlas-press inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[7px] bg-[#1D5FD6] px-4 py-2 text-[13.5px] font-bold text-white hover:bg-[#174EB3] disabled:opacity-40 sm:min-h-0 sm:text-[13px]"
                  >
                    Next Story
                    <ArrowRight size={14} strokeWidth={2} absoluteStrokeWidth />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleMathMastered(activeStory.key)}
                  className={`atlas-press inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[7px] px-4 py-2 text-[13.5px] font-bold sm:min-h-0 sm:w-auto sm:text-[13px] ${
                    state.mathMastered.includes(activeStory.key)
                      ? 'bg-[#147A50] text-white'
                      : 'border border-[#345894] bg-[#172B4D] text-[#E4ECF7]'
                  }`}
                >
                  <CheckCircle2 size={14} strokeWidth={2} absoluteStrokeWidth />
                  {state.mathMastered.includes(activeStory.key) ? 'Fact Locked In' : 'Mark Mastered'}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>
      )}

      {/* TAB 2: INTERACTIVE 12x12 MATRIX (Inspector pinned first on mobile) */}
      {tab === 'matrix' && (
        <div className="grid grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-[1fr_360px]">
          <section className="atlas-sheet order-last overflow-x-auto p-4 sm:p-5 xl:order-first">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[19px]">Interactive 12 × 12 Matrix</h2>
              <span className="font-mono text-[10.5px] font-bold text-[#1D5FD6] sm:hidden">SCROLL →</span>
            </div>
            <p className="mt-1 text-[13px] text-[#52637A]">
              Tap any cell to inspect its peg collision story and Major System phonetic lock.
            </p>
            <div className="mt-3.5 min-w-[540px] sm:mt-4">
              <div className="grid grid-cols-12 gap-1">
                <div className="sticky left-0 z-10 flex h-9 items-center justify-center rounded bg-[#14243E] font-mono text-[12px] font-bold text-white">
                  ×
                </div>
                {Array.from({ length: 11 }, (_, i) => i + 2).map((col) => (
                  <div
                    key={`h-${col}`}
                    className="tabular flex h-9 items-center justify-center rounded bg-[#EBF2FF] font-mono text-[12px] font-bold text-[#1D5FD6]"
                  >
                    {col}
                  </div>
                ))}

                {Array.from({ length: 11 }, (_, rIdx) => rIdx + 2).map((row) => (
                  <React.Fragment key={`r-${row}`}>
                    <div className="tabular sticky left-0 z-10 flex h-10 items-center justify-center rounded bg-[#EBF2FF] font-mono text-[12px] font-bold text-[#1D5FD6]">
                      {row}
                    </div>
                    {Array.from({ length: 11 }, (_, cIdx) => cIdx + 2).map((col) => {
                      const canonKey = `${Math.min(row, col)}x${Math.max(row, col)}`;
                      const isSel = selectedCell.a === row && selectedCell.b === col;
                      const mastered = state.mathMastered.includes(canonKey);
                      return (
                        <button
                          key={`${row}x${col}`}
                          type="button"
                          onClick={() => setSelectedCell({ a: row, b: col })}
                          className={`atlas-press tabular flex h-10 items-center justify-center rounded font-mono text-[13px] font-bold ${
                            isSel
                              ? 'bg-[#D94826] text-white'
                              : mastered
                                ? 'bg-[#1D5FD6] text-white hover:bg-[#174EB3]'
                                : 'border border-[#DCE4F0] bg-[#F8FAFC] text-[#131C2B] hover:border-[#93B4E2] hover:bg-[#EDF3FC]'
                          }`}
                        >
                          {row * col}
                        </button>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>

          <aside className="atlas-blueprint order-first flex flex-col justify-between p-4 sm:p-6 xl:order-last">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="tabular font-mono text-[24px] font-extrabold text-white sm:text-[28px]">
                  {selectedCell.a} × {selectedCell.b} = {matrixFact.product}
                </span>
                <span className="inline-block rounded bg-[#D94826] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                  {matrixFact.majorPeg}
                </span>
              </div>

              <div className="mt-4 rounded-[8px] border border-[#2C4B7E] bg-[#0D1A30] p-3.5 sm:p-4">
                <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#95BDFB]">
                  <Sparkles size={14} strokeWidth={2} absoluteStrokeWidth />
                  Story Hook
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-[#EEF4FD]">
                  {state.mathCustomHooks[matrixFact.key] || matrixFact.storyScene}
                </p>
              </div>

              <div className="mt-3.5 sm:mt-4">
                <label htmlFor="matrix-hook" className="block text-[12px] font-semibold text-[#A9C2E6]">
                  Edit Personal Story for {matrixFact.a} × {matrixFact.b}
                </label>
                <textarea
                  id="matrix-hook"
                  rows={2}
                  value={state.mathCustomHooks[matrixFact.key] || ''}
                  onChange={(e) => setMathHook(matrixFact.key, e.target.value)}
                  placeholder="Write your own vivid visual link..."
                  className="mt-1.5 w-full rounded-[7px] border border-[#345894] bg-[#142544] px-3 py-2 text-[16px] text-white placeholder:text-[#7D9CC7] sm:text-[13px]"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleMathMastered(matrixFact.key)}
              className={`atlas-press mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] px-4 py-2.5 text-[13.5px] font-bold sm:mt-5 sm:min-h-0 ${
                state.mathMastered.includes(matrixFact.key)
                  ? 'bg-[#147A50] text-white'
                  : 'bg-[#1D5FD6] text-white hover:bg-[#174EB3]'
              }`}
            >
              <CheckCircle2 size={15} strokeWidth={2} absoluteStrokeWidth />
              {state.mathMastered.includes(matrixFact.key) ? 'Mastered' : 'Mark Fact Mastered'}
            </button>
          </aside>
        </div>
      )}

      {/* TAB 3: TIMED SPEED RECALL DRILL */}
      {tab === 'speed' && (
        <section className="atlas-sheet mx-auto max-w-2xl p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Timer size={18} strokeWidth={2} absoluteStrokeWidth className="text-[#D94826]" />
              <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[20px]">Rapid Peg Recall Sprint</h2>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setDrillScope('tricky');
                  pickNextDrillFact('tricky');
                }}
                className={`atlas-press min-h-[36px] rounded-md px-3 py-1.5 font-mono text-[11px] font-bold sm:min-h-0 ${
                  drillScope === 'tricky' ? 'bg-[#14243E] text-white' : 'bg-[#EFF3F8] text-[#42526B]'
                }`}
              >
                TRICKY FACTS
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrillScope('full');
                  pickNextDrillFact('full');
                }}
                className={`atlas-press min-h-[36px] rounded-md px-3 py-1.5 font-mono text-[11px] font-bold sm:min-h-0 ${
                  drillScope === 'full' ? 'bg-[#14243E] text-white' : 'bg-[#EFF3F8] text-[#42526B]'
                }`}
              >
                ALL 2–12
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-5 sm:gap-3">
            <div className="rounded-[8px] border border-[#DCE4F0] bg-[#F8FAFC] p-2.5 text-center sm:p-3">
              <div className="font-mono text-[10px] font-semibold text-[#52637A] uppercase sm:text-[10.5px]">Correct</div>
              <div className="tabular mt-1 font-mono text-[19px] font-bold text-[#1D5FD6] sm:text-[22px]">
                {drillStats.correct}/{drillStats.attempts}
              </div>
            </div>
            <div className="rounded-[8px] border border-[#DCE4F0] bg-[#F8FAFC] p-2.5 text-center sm:p-3">
              <div className="font-mono text-[10px] font-semibold text-[#52637A] uppercase sm:text-[10.5px]">Hot Streak</div>
              <div className="tabular mt-1 flex items-center justify-center gap-1 font-mono text-[19px] font-bold text-[#D94826] sm:text-[22px]">
                <Zap size={15} strokeWidth={2.2} absoluteStrokeWidth />
                {drillStats.streak}
              </div>
            </div>
            <div className="rounded-[8px] border border-[#DCE4F0] bg-[#F8FAFC] p-2.5 text-center sm:p-3">
              <div className="font-mono text-[10px] font-semibold text-[#52637A] uppercase sm:text-[10.5px]">Accuracy</div>
              <div className="tabular mt-1 font-mono text-[19px] font-bold text-[#147A50] sm:text-[22px]">
                {drillStats.attempts ? Math.round((drillStats.correct / drillStats.attempts) * 100) : 100}%
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-[10px] border border-[#C8D4E4] bg-[#F8FAFC] p-4 text-center sm:mt-6 sm:p-6">
            <div className="tabular font-mono text-[38px] font-extrabold text-[#131C2B] sm:text-[48px]">
              {drillFact.a} × {drillFact.b} = ?
            </div>
            <div className="mt-1.5 text-[13.5px] font-semibold text-[#1D5FD6] sm:mt-2 sm:text-[14px]">
              {NUMBER_PEG_CHARACTERS[drillFact.a]?.character} × {NUMBER_PEG_CHARACTERS[drillFact.b]?.character}
            </div>

            {drillHint && (
              <div className="mt-4 rounded-[8px] border border-[#BFD3F5] bg-[#EBF2FF] p-3.5 text-left text-[13.5px] text-[#131C2B]">
                <strong>Story Cue ({drillFact.majorPeg}):</strong> {state.mathCustomHooks[drillFact.key] || drillFact.storyScene}
              </div>
            )}

            <form onSubmit={handleDrillSubmit} className="mx-auto mt-5 flex max-w-sm gap-2">
              <input
                type="number"
                inputMode="numeric"
                pattern="[0-9]*"
                value={drillInput}
                onChange={(e) => setDrillInput(e.target.value)}
                placeholder="Answer..."
                className="tabular min-h-[46px] flex-1 rounded-[8px] border border-[#B9C8DC] bg-white px-4 py-2.5 text-center font-mono text-[20px] font-bold text-[#131C2B] sm:min-h-0 sm:text-[18px]"
              />
              <button
                type="submit"
                className="atlas-press min-h-[46px] rounded-[8px] bg-[#1D5FD6] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0"
              >
                Check
              </button>
            </form>

            <div className="mt-4 flex items-center justify-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setDrillHint((h) => !h)}
                className="atlas-press min-h-[40px] rounded-md border border-[#C8D4E4] bg-white px-3.5 py-2 text-[12.5px] font-semibold text-[#42526B] sm:min-h-0 sm:px-3 sm:py-1.5"
              >
                {drillHint ? 'Hide Story Cue' : 'Show Story Cue'}
              </button>
              <button
                type="button"
                onClick={() => pickNextDrillFact(drillScope)}
                className="atlas-press inline-flex min-h-[40px] items-center gap-1 rounded-md border border-[#C8D4E4] bg-white px-3.5 py-2 text-[12.5px] font-semibold text-[#42526B] sm:min-h-0 sm:px-3 sm:py-1.5"
              >
                <RefreshCw size={12} strokeWidth={2} absoluteStrokeWidth />
                Skip
              </button>
            </div>

            {drillStatus !== 'idle' && (
              <div
                className={`mt-4 rounded-md px-3 py-2 text-[13.5px] font-bold ${
                  drillStatus === 'ok' ? 'bg-[#E8F6EF] text-[#116442]' : 'bg-[#FDF0EC] text-[#A83217]'
                }`}
              >
                {drillStatus === 'ok'
                  ? `Locked in! ${drillFact.a} × ${drillFact.b} = ${drillFact.product} (${drillFact.majorPeg})`
                  : `Try again — picture the story cue above!`}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
