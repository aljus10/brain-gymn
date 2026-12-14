import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Pause,
  Play,
  RefreshCw,
  Search,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ALL_118_ELEMENTS,
  ELEMENT_BY_NUMBER,
  PERIODIC_STORY_CHAPTERS,
  type PeriodicElement,
} from '../data/periodicTable';
import { MAJOR_TWO_DIGIT_PEGS } from '../data/frameworks';
import { useAtlas } from '../store/useAtlasStore';
import { useHorizontalSwipe } from '../hooks/useHorizontalSwipe';

type TabMode = 'story' | 'recall' | 'atlas';

const CATEGORY_STYLES: Record<PeriodicElement['category'], { bg: string; border: string; label: string }> = {
  nonmetal: { bg: '#EBF2FF', border: '#93B6F2', label: 'Nonmetal' },
  'noble-gas': { bg: '#F2EEFF', border: '#B9A4F5', label: 'Noble Gas' },
  alkali: { bg: '#FDF0EC', border: '#EDAA9A', label: 'Alkali Metal' },
  'alkaline-earth': { bg: '#FEF6E7', border: '#E8C57B', label: 'Alkaline Earth' },
  metalloid: { bg: '#E8F6EF', border: '#8BD1B3', label: 'Metalloid' },
  halogen: { bg: '#E6F5F7', border: '#87CDD4', label: 'Halogen' },
  transition: { bg: '#F1F5F9', border: '#B8C7DC', label: 'Transition Metal' },
  'post-transition': { bg: '#F5F3EE', border: '#C9C0B1', label: 'Post-Transition' },
  lanthanide: { bg: '#F9EEF5', border: '#D7A5C5', label: 'Lanthanide' },
  actinide: { bg: '#FCEEEF', border: '#E4A5AB', label: 'Actinide' },
};

function majorHintForNumber(n: number): string {
  const s = String(n).padStart(2, '0');
  if (n < 100 && MAJOR_TWO_DIGIT_PEGS[s]) return `${n} = ${MAJOR_TWO_DIGIT_PEGS[s]}`;
  if (n >= 100) {
    const tail = String(n - 100).padStart(2, '0');
    return `${n} = Tie + ${MAJOR_TWO_DIGIT_PEGS[tail] || tail}`;
  }
  return String(n);
}

export function PeriodicTableStoryView() {
  const { state, setPeriodicHook, togglePeriodicMastered } = useAtlas();
  const [tab, setTab] = useState<TabMode>('story');
  const [chapterId, setChapterId] = useState(PERIODIC_STORY_CHAPTERS[0].id);
  const [beatIdx, setBeatIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [focusMode, setFocusMode] = useState(false);

  // Recall mode state
  const [reverseOrder, setReverseOrder] = useState(false);
  const [recallIdx, setRecallIdx] = useState(0);
  const [recallInput, setRecallInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [recallFeedback, setRecallFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [recallScore, setRecallScore] = useState(0);

  // Atlas explorer state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAtomicNum, setSelectedAtomicNum] = useState<number>(1);

  const chapter = useMemo(
    () => PERIODIC_STORY_CHAPTERS.find((c) => c.id === chapterId) || PERIODIC_STORY_CHAPTERS[0],
    [chapterId],
  );

  const currentBeat = chapter.beats[beatIdx] || chapter.beats[0];
  const currentEl = ELEMENT_BY_NUMBER[currentBeat.atomicNumber];
  const prevBeat = beatIdx > 0 ? chapter.beats[beatIdx - 1] : null;
  const nextBeat = beatIdx < chapter.beats.length - 1 ? chapter.beats[beatIdx + 1] : null;

  const storySwipe = useHorizontalSwipe(
    () => {
      setIsPlaying(false);
      setBeatIdx((i) => Math.min(chapter.beats.length - 1, i + 1));
    },
    () => {
      setIsPlaying(false);
      setBeatIdx((i) => Math.max(0, i - 1));
    },
    tab !== 'story',
  );

  // Story autoplay
  useEffect(() => {
    if (!isPlaying || tab !== 'story') return;
    const timer = window.setInterval(() => {
      setBeatIdx((prev) => {
        if (prev >= chapter.beats.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, tab, chapter.beats.length]);

  // Keyboard arrow stepping inside Story Mode
  useEffect(() => {
    if (tab !== 'story') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') setBeatIdx((i) => Math.min(chapter.beats.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setBeatIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, chapter.beats.length]);

  const recallSequence = useMemo(
    () => (reverseOrder ? [...chapter.beats].reverse() : chapter.beats),
    [chapter.beats, reverseOrder],
  );
  const recallBeat = recallSequence[recallIdx] || recallSequence[0];
  const recallEl = ELEMENT_BY_NUMBER[recallBeat.atomicNumber];

  const handleCheckRecall = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = recallInput.trim().toLowerCase();
    if (!cleaned) return;
    const match =
      cleaned === recallEl.name.toLowerCase() || cleaned === recallEl.symbol.toLowerCase();
    if (match) {
      setRecallFeedback('correct');
      setRecallScore((s) => s + 1);
      if (!state.periodicMastered.includes(recallEl.number)) {
        togglePeriodicMastered(recallEl.number);
      }
    } else {
      setRecallFeedback('wrong');
    }
  };

  const advanceRecall = () => {
    setRecallInput('');
    setShowHint(false);
    setRecallFeedback('idle');
    setRecallIdx((i) => (i + 1) % recallSequence.length);
  };

  const resetRecall = (rev: boolean) => {
    setReverseOrder(rev);
    setRecallIdx(0);
    setRecallInput('');
    setShowHint(false);
    setRecallFeedback('idle');
    setRecallScore(0);
  };

  const selectedAtlasEl = ELEMENT_BY_NUMBER[selectedAtomicNum] || ALL_118_ELEMENTS[0];
  const matchedStoryBeat = useMemo(() => {
    for (const ch of PERIODIC_STORY_CHAPTERS) {
      const found = ch.beats.find((b) => b.atomicNumber === selectedAtlasEl.number);
      if (found) return found;
    }
    return null;
  }, [selectedAtlasEl.number]);

  const filteredAtlas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ALL_118_ELEMENTS;
    return ALL_118_ELEMENTS.filter(
      (el) =>
        el.name.toLowerCase().includes(q) ||
        el.symbol.toLowerCase().includes(q) ||
        String(el.number) === q,
    );
  }, [searchQuery]);

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <header
        className={`atlas-sheet recall-dim flex flex-col gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between ${
          focusMode && tab === 'story' ? 'opacity-40 hover:opacity-100' : 'opacity-100'
        }`}
      >
        <div>
          <h1 className="text-[21px] font-extrabold text-[#131C2B] sm:text-[26px]">
            Periodic Table — Animated Story Mode
          </h1>
          <p className="mt-1 text-[13px] text-[#42526B] sm:text-[14px]">
            Memorize elements via Chain Linking, Word Substitution, and Major System atomic locks ·{' '}
            <span className="tabular font-mono font-bold text-[#1D5FD6]">
              {state.periodicMastered.length}/118 MASTERED
            </span>
          </p>
        </div>

        <div className="grid shrink-0 grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2" role="tablist" aria-label="Periodic table views">
          {(
            [
              { id: 'story', label: 'Story', desktopLabel: 'Story Theater' },
              { id: 'recall', label: 'Recall', desktopLabel: 'Recall Quiz' },
              { id: 'atlas', label: '118 Atlas', desktopLabel: 'Full 118 Atlas' },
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

      {/* Chapter Selector Strip (Single horizontal rail on phone so Story Theater stays above the fold) */}
      {tab !== 'atlas' && (
        <div
          className={`recall-dim no-scrollbar flex gap-2.5 overflow-x-auto pb-0.5 sm:grid sm:grid-cols-2 sm:gap-3 sm:overflow-visible sm:pb-0 xl:grid-cols-4 ${
            focusMode && tab === 'story' ? 'opacity-35 hover:opacity-100' : 'opacity-100'
          }`}
        >
          {PERIODIC_STORY_CHAPTERS.map((ch) => {
            const active = ch.id === chapter.id;
            const masteredInCh = ch.beats.filter((b) => state.periodicMastered.includes(b.atomicNumber)).length;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setChapterId(ch.id);
                  setBeatIdx(0);
                  setIsPlaying(false);
                  resetRecall(false);
                }}
                className={`atlas-press min-w-[205px] shrink-0 rounded-[10px] border p-3.5 text-left sm:min-w-0 sm:p-4 ${
                  active
                    ? 'border-[#1D5FD6] bg-[#EBF2FF]'
                    : 'border-[#C8D4E4] bg-white hover:border-[#94B1DA]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#1D5FD6]">{ch.rangeLabel}</span>
                  <span className="tabular font-mono text-[11px] font-bold text-[#52637A]">
                    {masteredInCh}/{ch.beats.length}
                  </span>
                </div>
                <div className="mt-1 font-display text-[14px] font-bold text-[#131C2B] sm:text-[15px]">{ch.title}</div>
              </button>
            );
          })}
        </div>
      )}

      {/* TAB 1: ANIMATED STORY THEATER */}
      {tab === 'story' && (
        <div className="space-y-4 sm:space-y-5">
          <section {...storySwipe} className="atlas-blueprint p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div>
                <h2 className="text-[18px] font-extrabold text-white sm:text-[21px]">{chapter.title}</h2>
                <p className="mt-0.5 text-[13px] text-[#A9C2E6] sm:mt-1 sm:text-[13.5px]">{chapter.setting}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFocusMode((f) => !f)}
                  className="atlas-press inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-[7px] border border-[#345894] bg-[#172B4D] px-3 py-2 text-[12.5px] font-semibold text-[#E8F1FF] hover:bg-[#203A66] sm:min-h-0 sm:flex-initial"
                >
                  {focusMode ? <Eye size={14} strokeWidth={2} absoluteStrokeWidth /> : <EyeOff size={14} strokeWidth={2} absoluteStrokeWidth />}
                  {focusMode ? 'Exit Focus' : 'Focus Mode'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (beatIdx >= chapter.beats.length - 1) setBeatIdx(0);
                    setIsPlaying((p) => !p);
                  }}
                  className="atlas-press inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-[7px] bg-[#D94826] px-4 py-2 text-[13px] font-bold text-white hover:bg-[#B83A1C] sm:min-h-0 sm:flex-initial"
                >
                  {isPlaying ? <Pause size={14} strokeWidth={2.2} absoluteStrokeWidth /> : <Play size={14} strokeWidth={2.2} absoluteStrokeWidth />}
                  {isPlaying ? 'Pause' : 'Play Cinema'}
                </button>
              </div>
            </div>

            {/* Kinetic Conduit Step Track */}
            <div className="no-scrollbar mt-4 flex items-center gap-1.5 overflow-x-auto pb-1.5 sm:mt-6 sm:pb-2">
              {chapter.beats.map((b, idx) => {
                const el = ELEMENT_BY_NUMBER[b.atomicNumber];
                const isCur = idx === beatIdx;
                const isDone = state.periodicMastered.includes(b.atomicNumber);
                return (
                  <button
                    key={b.atomicNumber}
                    type="button"
                    onClick={() => {
                      setBeatIdx(idx);
                      setIsPlaying(false);
                    }}
                    className={`atlas-press flex min-h-[48px] min-w-[58px] flex-1 flex-col items-center justify-center rounded-[8px] border px-2 py-2 sm:min-h-0 sm:min-w-[68px] sm:py-2.5 ${
                      isCur
                        ? 'border-[#D94826] bg-[#D94826] text-white'
                        : isDone
                          ? 'border-[#2E73E8] bg-[#1D5FD6]/30 text-white'
                          : 'border-[#2E4D80] bg-[#152847] text-[#B8D0F2] hover:border-[#5D87C7]'
                    }`}
                  >
                    <span className="tabular font-mono text-[10px] opacity-85">{el.number}</span>
                    <span className="font-display text-[15px] font-extrabold sm:text-[16px]">{el.symbol}</span>
                  </button>
                );
              })}
            </div>

            {/* Animated Center Stage (Compact horizontal tile on phone so scene + controls fit in 1 viewport) */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${chapter.id}-${currentBeat.atomicNumber}`}
                initial={{ opacity: 0, transform: 'translateX(18px)' }}
                animate={{ opacity: 1, transform: 'translateX(0px)' }}
                exit={{ opacity: 0, transform: 'translateX(-18px)' }}
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                className="mt-4 grid grid-cols-1 gap-4 rounded-[10px] border border-[#2C4B7E] bg-[#0D1B33] p-4 sm:mt-5 sm:gap-5 sm:p-6 lg:grid-cols-[200px_1fr]"
              >
                {/* Element Coordinate Tile — sleek horizontal banner on mobile, classic tile on desktop */}
                <div className="flex flex-row items-center justify-between gap-3 rounded-[9px] border border-[#3B62A1] bg-[#152A4D] p-3.5 lg:flex-col lg:items-stretch lg:p-5">
                  <div className="flex items-center gap-3 lg:flex-col lg:items-stretch lg:gap-0">
                    <div className="hidden items-center justify-between font-mono text-[12px] text-[#95BDFB] lg:flex">
                      <span className="tabular font-bold">#{String(currentEl.number).padStart(2, '0')}</span>
                      <span className="tabular">{currentEl.mass}</span>
                    </div>
                    <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-[8px] bg-[#0D1A30] lg:my-4 lg:h-auto lg:w-auto lg:bg-transparent">
                      <span className="tabular font-mono text-[10px] font-bold text-[#95BDFB] lg:hidden">
                        #{String(currentEl.number).padStart(2, '0')}
                      </span>
                      <div className="font-display text-[28px] leading-none font-extrabold text-white lg:text-[54px]">
                        {currentEl.symbol}
                      </div>
                    </div>
                    <div className="min-w-0 lg:text-center">
                      <div className="font-display text-[18px] font-bold text-[#DCE9FF] lg:mt-2">
                        {currentEl.name}
                      </div>
                      <div className="tabular font-mono text-[11px] text-[#95BDFB] lg:hidden">
                        MASS {currentEl.mass}
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 rounded bg-[#0D1A30] px-2.5 py-1.5 text-center font-mono text-[11px] font-bold text-[#FF9B80]">
                    {currentBeat.majorLock}
                  </div>
                </div>

                {/* Vivid Story Hook & Action Link */}
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#D94826] px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.06em] text-white">
                        ACTION · {currentBeat.actionVerb}
                      </span>
                      <span className="rounded bg-[#1D5FD6]/30 px-2.5 py-1 font-mono text-[11px] font-bold text-[#B6D3FF]">
                        SOUND HOOK · {currentBeat.soundCue}
                      </span>
                    </div>

                    <p className="mt-3.5 text-[17px] leading-[1.55] font-medium text-[#F4F8FF] sm:mt-4 sm:text-[21px]">
                      {state.periodicCustomHooks[currentEl.number] || currentBeat.storyScene}
                    </p>

                    {/* Prev -> Next Bridge Indicators */}
                    <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11.5px] text-[#9CB9E4] sm:mt-5 sm:gap-3 sm:text-[12px]">
                      <span>
                        PREV: {prevBeat ? `${ELEMENT_BY_NUMBER[prevBeat.atomicNumber].symbol} (${prevBeat.soundCue})` : 'START'}
                      </span>
                      <span aria-hidden="true">→</span>
                      <span className="text-[#FF9B80]">
                        NEXT: {nextBeat ? `${ELEMENT_BY_NUMBER[nextBeat.atomicNumber].symbol} (${nextBeat.soundCue})` : 'END'}
                      </span>
                    </div>
                  </div>

                  {/* Controls first on thumb reach, Custom Hook right below */}
                  <div className="mt-5 space-y-3 border-t border-[#25406E] pt-4 sm:mt-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                      <div className="grid grid-cols-2 gap-2 sm:flex">
                        <button
                          type="button"
                          disabled={beatIdx === 0}
                          onClick={() => {
                            setIsPlaying(false);
                            setBeatIdx((i) => Math.max(0, i - 1));
                          }}
                          className="atlas-press inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[7px] border border-[#345894] bg-[#172B4D] px-3.5 py-2 text-[13.5px] font-semibold text-white disabled:opacity-40 sm:min-h-0 sm:text-[13px]"
                        >
                          <ArrowLeft size={14} strokeWidth={2} absoluteStrokeWidth />
                          Prev
                        </button>
                        <button
                          type="button"
                          disabled={beatIdx === chapter.beats.length - 1}
                          onClick={() => {
                            setIsPlaying(false);
                            setBeatIdx((i) => Math.min(chapter.beats.length - 1, i + 1));
                          }}
                          className="atlas-press inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[7px] bg-[#1D5FD6] px-4 py-2 text-[13.5px] font-bold text-white hover:bg-[#174EB3] disabled:opacity-40 sm:min-h-0 sm:text-[13px]"
                        >
                          Next Beat
                          <ArrowRight size={14} strokeWidth={2} absoluteStrokeWidth />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => togglePeriodicMastered(currentEl.number)}
                        className={`atlas-press inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[7px] px-3.5 py-2 text-[13.5px] font-bold sm:min-h-0 sm:w-auto sm:text-[13px] ${
                          state.periodicMastered.includes(currentEl.number)
                            ? 'bg-[#147A50] text-white'
                            : 'border border-[#345894] bg-[#172B4D] text-[#D2E3FA] hover:bg-[#213B69]'
                        }`}
                      >
                        <CheckCircle2 size={14} strokeWidth={2} absoluteStrokeWidth />
                        {state.periodicMastered.includes(currentEl.number) ? 'Mastered' : 'Mark Locked In'}
                      </button>
                    </div>

                    <div className="pt-1">
                      <label htmlFor="custom-el-hook" className="block text-[12px] font-semibold text-[#A9C2E6]">
                        Personalize your visual hook for {currentEl.name} (swipe stage left/right on phone):
                      </label>
                      <input
                        id="custom-el-hook"
                        type="text"
                        value={state.periodicCustomHooks[currentEl.number] || ''}
                        onChange={(e) => setPeriodicHook(currentEl.number, e.target.value)}
                        placeholder="Leave blank for guided scene, or type your own vivid image..."
                        className="mt-1.5 w-full rounded-[7px] border border-[#345894] bg-[#142544] px-3.5 py-2 text-[16px] text-white placeholder:text-[#7D9CC7] sm:text-[13.5px]"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      )}

      {/* TAB 2: FORWARD & REVERSE RECALL QUIZ */}
      {tab === 'recall' && (
        <section className="atlas-sheet mx-auto max-w-3xl p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[19px] font-bold text-[#131C2B] sm:text-[21px]">
                {reverseOrder ? 'Backward Chain Recall' : 'Forward Chain Recall'} · {chapter.title}
              </h2>
              <p className="mt-1 text-[13px] text-[#52637A] sm:text-[13.5px]">
                Type the element name or symbol ({recallIdx + 1} of {recallSequence.length}) · Score:{' '}
                <span className="tabular font-mono font-bold text-[#1D5FD6]">{recallScore}</span>
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => resetRecall(!reverseOrder)}
                className="atlas-press inline-flex min-h-[40px] items-center gap-1.5 rounded-[7px] border border-[#C8D4E4] bg-[#F3F5F8] px-3 py-2 text-[13px] font-semibold text-[#131C2B] hover:bg-[#E7ECF4] sm:min-h-0"
              >
                <RefreshCw size={14} strokeWidth={2} absoluteStrokeWidth />
                Switch to {reverseOrder ? 'Forward' : 'Backward'}
              </button>
            </div>
          </div>

          <div className="mt-5 rounded-[10px] border border-[#C8D4E4] bg-[#F8FAFC] p-4 sm:mt-6 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="tabular rounded-md bg-[#14243E] px-3 py-1 font-mono text-[12.5px] font-bold text-white sm:text-[13px]">
                ATOMIC NUMBER #{recallEl.number}
              </span>
              <span className="font-mono text-[11.5px] font-semibold text-[#D94826] sm:text-[12px]">
                MAJOR LOCK: {recallBeat.majorLock}
              </span>
            </div>

            <div className="mt-4 text-[15px] text-[#42526B] sm:text-[16px]">
              Picture the {reverseOrder ? 'reverse' : 'next'} link in <strong>{chapter.setting}</strong>. Which element sits at position{' '}
              <strong>#{recallEl.number}</strong>?
            </div>

            {showHint && (
              <div className="mt-3 rounded-[8px] border border-[#BFD3F5] bg-[#EBF2FF] px-4 py-3 text-[13.5px] text-[#131C2B]">
                <strong>Story Cue:</strong> {recallBeat.soundCue} — {state.periodicCustomHooks[recallEl.number] || recallBeat.storyScene}
              </div>
            )}

            <form onSubmit={handleCheckRecall} className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
              <input
                type="text"
                autoComplete="off"
                value={recallInput}
                onChange={(e) => setRecallInput(e.target.value)}
                placeholder="Type element name or symbol (e.g. Carbon or C)..."
                className="flex-1 rounded-[8px] border border-[#B9C8DC] bg-white px-4 py-2.5 text-[16px] text-[#131C2B] sm:text-[15px]"
              />
              <div className="grid grid-cols-2 gap-2 sm:flex">
                <button
                  type="submit"
                  className="atlas-press min-h-[44px] rounded-[8px] bg-[#1D5FD6] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0"
                >
                  Verify
                </button>
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="atlas-press min-h-[44px] rounded-[8px] border border-[#C8D4E4] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#42526B] hover:bg-[#F3F5F8] sm:min-h-0"
                >
                  {showHint ? 'Hide Cue' : 'Story Hint'}
                </button>
              </div>
            </form>

            {recallFeedback !== 'idle' && (
              <div
                className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[8px] px-4 py-3 text-[14px] font-semibold ${
                  recallFeedback === 'correct'
                    ? 'bg-[#E8F6EF] text-[#116442]'
                    : 'bg-[#FDF0EC] text-[#A83217]'
                }`}
              >
                <span>
                  {recallFeedback === 'correct'
                    ? `Exact match: ${recallEl.name} (${recallEl.symbol}) — #${recallEl.number}`
                    : `Answer: ${recallEl.name} (${recallEl.symbol}) — Cue: ${recallBeat.soundCue}`}
                </span>
                <button
                  type="button"
                  onClick={advanceRecall}
                  className="atlas-press inline-flex min-h-[40px] items-center gap-1 rounded-md bg-[#14243E] px-3.5 py-1.5 text-[13px] font-bold text-white sm:min-h-0"
                >
                  Next Element
                  <ArrowRight size={13} strokeWidth={2} absoluteStrokeWidth />
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 3: FULL 118-ELEMENT PERIODIC ATLAS (Inspector pinned first on mobile so tapped elements show immediately) */}
      {tab === 'atlas' && (
        <div className="space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-[1fr_360px]">
            <section className="atlas-sheet order-last p-4 sm:p-5 xl:order-first">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[19px]">Complete 118-Element Reference Grid</h2>
                <div className="relative w-full sm:w-64">
                  <Search
                    size={15}
                    strokeWidth={2}
                    absoluteStrokeWidth
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#52637A]"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter name, symbol, or #..."
                    className="w-full rounded-[8px] border border-[#B9C8DC] bg-[#F8FAFC] py-2 ps-9 pe-3 text-[16px] text-[#131C2B] sm:text-[13.5px]"
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-1.5 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-10">
                {filteredAtlas.map((el) => {
                  const cat = CATEGORY_STYLES[el.category];
                  const isSel = selectedAtlasEl.number === el.number;
                  const mastered = state.periodicMastered.includes(el.number);
                  return (
                    <button
                      key={el.number}
                      type="button"
                      onClick={() => setSelectedAtomicNum(el.number)}
                      style={{
                        backgroundColor: isSel ? '#14243E' : cat.bg,
                        borderColor: isSel ? '#D94826' : cat.border,
                        color: isSel ? '#FFFFFF' : '#131C2B',
                      }}
                      className="atlas-press relative flex min-h-[58px] flex-col items-start rounded-[7px] border p-2 text-left"
                    >
                      <div className="flex w-full items-center justify-between font-mono text-[10px] opacity-80">
                        <span className="tabular">{el.number}</span>
                        {mastered && (
                          <Check size={10} strokeWidth={3} absoluteStrokeWidth className={isSel ? 'text-[#7BE0B5]' : 'text-[#147A50]'} />
                        )}
                      </div>
                      <div className="mt-0.5 font-display text-[16px] font-extrabold">{el.symbol}</div>
                      <div className="w-full truncate text-[10px] opacity-85">{el.name}</div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Selected Element Inspector — sits on top on phone, right rail on desktop */}
            <aside className="atlas-blueprint order-first flex flex-col justify-between p-4 sm:p-6 xl:order-last">
              <div>
                <div className="flex items-center justify-between">
                  <span className="tabular rounded bg-[#1D5FD6] px-2.5 py-1 font-mono text-[12px] font-bold text-white">
                    #{String(selectedAtlasEl.number).padStart(3, '0')}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#A9C2E6]">
                    {CATEGORY_STYLES[selectedAtlasEl.category].label.toUpperCase()}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-3 sm:mt-4">
                  <span className="font-display text-[38px] leading-none font-extrabold text-white sm:text-[44px]">
                    {selectedAtlasEl.symbol}
                  </span>
                  <span className="font-display text-[20px] font-bold text-[#DCE9FF] sm:text-[22px]">
                    {selectedAtlasEl.name}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-[#A9C2E6] sm:gap-2 sm:text-[11.5px]">
                  <span className="rounded bg-[#172B4D] px-2.5 py-1">MASS {selectedAtlasEl.mass}</span>
                  <span className="rounded bg-[#172B4D] px-2.5 py-1">GRP {selectedAtlasEl.group}</span>
                  <span className="rounded bg-[#172B4D] px-2.5 py-1 text-[#FF9B80]">
                    MAJOR · {majorHintForNumber(selectedAtlasEl.number)}
                  </span>
                </div>

                <div className="mt-4 rounded-[8px] border border-[#2B4A7E] bg-[#0D1A30] p-3.5 sm:mt-5 sm:p-4">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#95BDFB]">
                    <Sparkles size={14} strokeWidth={2} absoluteStrokeWidth />
                    Mnemonic Story Hook
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#E4ECF7]">
                    {state.periodicCustomHooks[selectedAtlasEl.number] ||
                      matchedStoryBeat?.storyScene ||
                      `Create your own absurd image fusing ${selectedAtlasEl.name} (${selectedAtlasEl.symbol}) with its Major System peg (${majorHintForNumber(selectedAtlasEl.number)}).`}
                  </p>
                </div>

                <div className="mt-3.5 sm:mt-4">
                  <label htmlFor="atlas-hook-input" className="block text-[12px] font-semibold text-[#A9C2E6]">
                    Edit Personal Story Hook for {selectedAtlasEl.name}
                  </label>
                  <textarea
                    id="atlas-hook-input"
                    rows={2}
                    value={state.periodicCustomHooks[selectedAtlasEl.number] || ''}
                    onChange={(e) => setPeriodicHook(selectedAtlasEl.number, e.target.value)}
                    placeholder="Write a vivid, exaggerated scene linking symbol + atomic number..."
                    className="mt-1.5 w-full rounded-[8px] border border-[#345894] bg-[#142544] px-3 py-2 text-[16px] text-white placeholder:text-[#7D9CC7] sm:text-[13px]"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => togglePeriodicMastered(selectedAtlasEl.number)}
                className={`atlas-press mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] px-4 py-2.5 text-[13.5px] font-bold sm:mt-5 sm:min-h-0 ${
                  state.periodicMastered.includes(selectedAtlasEl.number)
                    ? 'bg-[#147A50] text-white'
                    : 'bg-[#1D5FD6] text-white hover:bg-[#174EB3]'
                }`}
              >
                <CheckCircle2 size={15} strokeWidth={2} absoluteStrokeWidth />
                {state.periodicMastered.includes(selectedAtlasEl.number)
                  ? `${selectedAtlasEl.symbol} Mastered`
                  : `Mark ${selectedAtlasEl.symbol} Mastered`}
              </button>
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}
