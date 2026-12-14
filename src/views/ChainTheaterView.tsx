import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RefreshCw, Shuffle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FIRE_HYDRANT_CHAIN } from '../data/defaults';
import { useHorizontalSwipe } from '../hooks/useHorizontalSwipe';

const RANDOM_WORD_BANK = [
  'Lighthouse', 'Telescope', 'Pineapple', 'Submarine', 'Violin', 'Trampoline', 'Volcano', 'Compass',
  'Umbrella', 'Kangaroo', 'Chandelier', 'Skateboard', 'Anchor', 'Hourglass', 'Octopus', 'Parachute',
  'Typewriter', 'Cactus', 'Accordion', 'Zeppelin', 'Microphone', 'Snowglobe', 'Boomerang', 'Dragonfly',
  'Hammock', 'Trophy', 'Lantern', 'Pretzel', 'Waterfall', 'Origami',
];

function drawRandom10(): string[] {
  const pool = [...RANDOM_WORD_BANK];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 10);
}

export function ChainTheaterView() {
  const [mode, setMode] = useState<'classic' | 'random'>('classic');
  const [classicIdx, setClassicIdx] = useState(0);
  const [classicPhase, setClassicPhase] = useState<'story' | 'recall'>('story');
  const [reverseRecall, setReverseRecall] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [graded, setGraded] = useState(false);

  // Random 10-word drill state
  const [randomWords, setRandomWords] = useState<string[]>(() => drawRandom10());
  const [userLinks, setUserLinks] = useState<Record<number, string>>({});
  const [randomPhase, setRandomPhase] = useState<'build' | 'recall'>('build');

  const classicLinks = FIRE_HYDRANT_CHAIN.links;
  const activeClassic = classicLinks[classicIdx];

  const classicSwipe = useHorizontalSwipe(
    () => setClassicIdx((i) => Math.min(classicLinks.length - 1, i + 1)),
    () => setClassicIdx((i) => Math.max(0, i - 1)),
    mode !== 'classic' || classicPhase !== 'story',
  );

  const targetWords = mode === 'classic' ? classicLinks.map((l) => l.cue) : randomWords;
  const orderedTarget = reverseRecall ? [...targetWords].reverse() : targetWords;

  const score = orderedTarget.filter((word, idx) => {
    const val = (answers[idx] || '').trim().toLowerCase();
    return val.length > 0 && word.toLowerCase().includes(val);
  }).length;

  const startFreshRandom = () => {
    setRandomWords(drawRandom10());
    setUserLinks({});
    setRandomPhase('build');
    setAnswers({});
    setGraded(false);
    setReverseRecall(false);
  };

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <header className="atlas-sheet flex flex-col gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-[21px] font-extrabold text-[#131C2B] sm:text-[26px]">Chain Linking Theater</h1>
          <p className="mt-1 text-[13px] text-[#42526B] sm:text-[14px]">
            Master Jim Kwik’s Limitless Ch. 13 Fire Hydrant chain, then prove forward &amp; backward recall on fresh random lists.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <button
            type="button"
            onClick={() => {
              setMode('classic');
              setAnswers({});
              setGraded(false);
            }}
            className={`atlas-press min-h-[42px] rounded-[8px] px-3 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
              mode === 'classic' ? 'bg-[#1D5FD6] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
            }`}
          >
            Fire Hydrant (10W)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('random');
              setAnswers({});
              setGraded(false);
            }}
            className={`atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] px-3 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
              mode === 'random' ? 'bg-[#1D5FD6] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
            }`}
          >
            <Shuffle size={14} strokeWidth={2} absoluteStrokeWidth />
            Random 10W
          </button>
        </div>
      </header>

      {/* CLASSIC FIRE HYDRANT MODE */}
      {mode === 'classic' && classicPhase === 'story' && (
        <section {...classicSwipe} className="atlas-blueprint p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[18px] font-extrabold text-white sm:text-[21px]">The Fire Hydrant → Neon Sign Benchmark</h2>
              <p className="mt-0.5 text-[13px] text-[#A9C2E6] sm:mt-1 sm:text-[13.5px]">
                Swipe or tap all 10 animated links once in 60 seconds, then test forward AND backward.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setClassicPhase('recall');
                setAnswers({});
                setGraded(false);
                setReverseRecall(false);
              }}
              className="atlas-press min-h-[42px] rounded-[8px] bg-[#D94826] px-4 py-2 text-[13.5px] font-bold text-white hover:bg-[#B83A1C] sm:min-h-0"
            >
              Test Forward &amp; Backward →
            </button>
          </div>

          {/* Horizontal scrollable rail on phone so the story stage stays immediately in view */}
          <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1 sm:mt-5 sm:grid sm:grid-cols-5 sm:overflow-visible sm:pb-0">
            {classicLinks.map((l, idx) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setClassicIdx(idx)}
                className={`atlas-press min-w-[120px] shrink-0 rounded-[7px] border px-3 py-2 text-left sm:min-w-0 ${
                  idx === classicIdx
                    ? 'border-[#D94826] bg-[#D94826] text-white'
                    : 'border-[#2E4D80] bg-[#152847] text-[#C5D8F6] hover:border-[#628DD1]'
                }`}
              >
                <div className="tabular font-mono text-[10px] opacity-80">LINK {String(idx + 1).padStart(2, '0')}</div>
                <div className="mt-0.5 truncate text-[13px] font-bold sm:text-[13.5px]">{l.cue}</div>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeClassic.id}
              initial={{ opacity: 0, transform: 'translateX(14px)' }}
              animate={{ opacity: 1, transform: 'translateX(0px)' }}
              exit={{ opacity: 0, transform: 'translateX(-14px)' }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="mt-4 rounded-[10px] border border-[#2C4B7E] bg-[#0D1B33] p-4 sm:mt-5 sm:p-6"
            >
              <div className="flex items-center gap-2.5">
                <span className="tabular rounded bg-[#1D5FD6] px-2.5 py-1 font-mono text-[12px] font-bold text-white">
                  {String(classicIdx + 1).padStart(2, '0')} / 10
                </span>
                <span className="rounded bg-[#D94826] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                  {activeClassic.actionVerb}
                </span>
              </div>
              <div className="mt-3.5 font-display text-[26px] font-extrabold text-white sm:mt-4 sm:text-[32px]">
                {activeClassic.cue}
              </div>
              <p className="mt-2.5 max-w-[66ch] text-[16.5px] leading-[1.55] text-[#E8F1FF] sm:text-[18px] sm:leading-[1.6]">
                {activeClassic.vividHook}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#25406E] pt-4 sm:mt-6 sm:flex sm:items-center sm:justify-between">
                <button
                  type="button"
                  disabled={classicIdx === 0}
                  onClick={() => setClassicIdx((i) => Math.max(0, i - 1))}
                  className="atlas-press inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[7px] border border-[#345894] bg-[#172B4D] px-3.5 py-2 text-[13.5px] font-semibold text-white disabled:opacity-40 sm:min-h-0 sm:text-[13px]"
                >
                  <ArrowLeft size={14} strokeWidth={2} absoluteStrokeWidth />
                  Prev
                </button>
                <button
                  type="button"
                  disabled={classicIdx === classicLinks.length - 1}
                  onClick={() => setClassicIdx((i) => Math.min(classicLinks.length - 1, i + 1))}
                  className="atlas-press inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[7px] bg-[#1D5FD6] px-4 py-2 text-[13.5px] font-bold text-white disabled:opacity-40 sm:min-h-0 sm:text-[13px]"
                >
                  Next Link
                  <ArrowRight size={14} strokeWidth={2} absoluteStrokeWidth />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>
      )}

      {/* RANDOM 10-WORD BUILDER */}
      {mode === 'random' && randomPhase === 'build' && (
        <section className="atlas-sheet p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[20px]">Fresh 10-Word Chain Challenge</h2>
              <p className="mt-0.5 text-[13px] text-[#52637A] sm:text-[13.5px]">
                Link each word vividly into the next using absurd motion—then tap Start Blind Recall.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              <button
                type="button"
                onClick={startFreshRandom}
                className="atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] border border-[#C8D4E4] bg-[#F3F5F8] px-3 py-2 text-[13px] font-semibold text-[#131C2B] sm:min-h-0 sm:px-3.5"
              >
                <RefreshCw size={14} strokeWidth={2} absoluteStrokeWidth />
                Deal New 10
              </button>
              <button
                type="button"
                onClick={() => {
                  setRandomPhase('recall');
                  setAnswers({});
                  setGraded(false);
                }}
                className="atlas-press min-h-[42px] rounded-[8px] bg-[#1D5FD6] px-3.5 py-2 text-[13px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0 sm:px-4 sm:text-[13.5px]"
              >
                Blind Recall →
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 md:grid-cols-2">
            {randomWords.map((word, idx) => (
              <div key={`${word}-${idx}`} className="rounded-[8px] border border-[#DCE4F0] bg-[#F8FAFC] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-display text-[15.5px] font-extrabold text-[#131C2B] sm:text-[16px]">
                    <span className="tabular flex h-6 w-6 items-center justify-center rounded bg-[#D94826] font-mono text-[11px] font-bold text-white">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {word}
                  </span>
                  {idx < randomWords.length - 1 && (
                    <span className="font-mono text-[11px] font-semibold text-[#1D5FD6]">
                      → {randomWords[idx + 1]}
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  value={userLinks[idx] || ''}
                  onChange={(e) => setUserLinks((prev) => ({ ...prev, [idx]: e.target.value }))}
                  placeholder={
                    idx < randomWords.length - 1
                      ? `How does ${word} collide with ${randomWords[idx + 1]}?`
                      : `Explosive final closing scene for ${word}!`
                  }
                  className="mt-2 w-full rounded-[6px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] text-[#131C2B] sm:py-1.5 sm:text-[13px]"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SHARED RECALL GRADER (CLASSIC OR RANDOM) */}
      {((mode === 'classic' && classicPhase === 'recall') || (mode === 'random' && randomPhase === 'recall')) && (
        <section className="atlas-sheet p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[20px]">
                {reverseRecall ? 'Backward Recall Test (10 → 01)' : 'Forward Recall Test (01 → 10)'}
              </h2>
              <p className="mt-0.5 text-[13px] text-[#52637A] sm:text-[13.5px]">
                Walk your visual movie without peeking. Test backward too—that proves real chain fusion!
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setReverseRecall((r) => !r);
                  setAnswers({});
                  setGraded(false);
                }}
                className="atlas-press inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[7px] border border-[#C8D4E4] bg-[#F3F5F8] px-3 py-2 text-[13px] font-semibold text-[#131C2B] sm:min-h-0"
              >
                <RefreshCw size={13} strokeWidth={2} absoluteStrokeWidth />
                {reverseRecall ? 'Forward' : 'Backward'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (mode === 'classic') setClassicPhase('story');
                  else setRandomPhase('build');
                }}
                className="atlas-press min-h-[40px] rounded-[7px] border border-[#C8D4E4] bg-white px-3 py-2 text-[13px] font-semibold text-[#42526B] sm:min-h-0"
              >
                Back to Story
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 sm:grid-cols-2">
            {orderedTarget.map((word, idx) => {
              const displayNum = reverseRecall ? 10 - idx : idx + 1;
              const val = answers[idx] || '';
              const matched = graded && val.trim().length > 0 && word.toLowerCase().includes(val.trim().toLowerCase());
              return (
                <div key={`${word}-${idx}`} className="rounded-[8px] border border-[#DCE4F0] bg-[#F8FAFC] p-3">
                  <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#52637A]">
                    <span>SLOT {String(displayNum).padStart(2, '0')}</span>
                    {graded && (
                      <span className={matched ? 'text-[#147A50]' : 'text-[#D94826]'}>
                        {matched ? `LOCKED (${word})` : `ANSWER: ${word}`}
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [idx]: e.target.value }))}
                    placeholder={`Word #${displayNum}...`}
                    className="mt-1.5 w-full rounded-[6px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] text-[#131C2B] sm:text-[14px]"
                  />
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2EAF3] pt-4">
            <button
              type="button"
              onClick={() => setGraded(true)}
              className="atlas-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#1D5FD6] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0 sm:w-auto"
            >
              <CheckCircle2 size={16} strokeWidth={2} absoluteStrokeWidth />
              Grade My Recall
            </button>
            {graded && (
              <div className="tabular font-mono text-[15px] font-extrabold text-[#147A50] sm:text-[16px]">
                RECALLED: {score} / 10 ({reverseRecall ? 'BACKWARD' : 'FORWARD'})
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
