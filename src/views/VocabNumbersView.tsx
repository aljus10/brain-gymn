import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, ChevronDown, ChevronUp, Hash, Plus, RefreshCw } from 'lucide-react';
import { MAJOR_SYSTEM_DIGITS, MAJOR_TWO_DIGIT_PEGS } from '../data/frameworks';
import { todayISO, useAtlas } from '../store/useAtlasStore';
import type { VocabCard } from '../types/atlas';

const SPANISH_CH13_SEEDS = [
  { term: 'Desventaja', language: 'Spanish', meaning: 'Handicap / Disadvantage', soundAlike: 'Desk van target', visualStory: 'Trying to sprint while dragging a heavy DESK strapped to a VAN with a giant TARGET—a huge handicap!' },
  { term: 'Pelo', language: 'Spanish', meaning: 'Hair', soundAlike: 'Pillow', visualStory: 'You fluff a giant PILLOW and out bursts a wild fountain of curly golden HAIR.' },
  { term: 'Bolso', language: 'Spanish', meaning: 'Handbag', soundAlike: 'Bowl sew', visualStory: 'You SEW two giant soup BOWLs together with a leather strap to make a luxury HANDBAG.' },
  { term: 'Dinero', language: 'Spanish', meaning: 'Money', soundAlike: 'Dinner hero', visualStory: 'A caped DINNER HERO swoops in at a restaurant and pays the entire check in crisp green MONEY.' },
  { term: 'Leer', language: 'Spanish', meaning: 'To read', soundAlike: 'Layer / Learjet', visualStory: 'You climb aboard a private LEARJET stacked ceiling-high with glowing books so you can READ in the clouds.' },
];

function addDaysISO(baseISO: string, days: number): string {
  const dt = new Date(baseISO + 'T00:00:00');
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function applySM2(card: VocabCard, quality: 1 | 3 | 4 | 5): VocabCard {
  const today = todayISO();
  let { repetitions, intervalDays, easeFactor } = card;
  if (quality < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) intervalDays = 1;
    else if (repetitions === 1) intervalDays = 3;
    else intervalDays = Math.round(intervalDays * easeFactor);
    repetitions += 1;
  }
  easeFactor = Math.max(1.3, Number((easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))).toFixed(2)));
  return {
    ...card,
    repetitions,
    intervalDays,
    easeFactor,
    nextReviewDate: addDaysISO(today, intervalDays),
  };
}

function generateDigits(len: number): string {
  let out = '';
  for (let i = 0; i < len; i++) out += Math.floor(Math.random() * 10);
  return out;
}

export function VocabNumbersView() {
  const { state, updateVocabCard, addVocabCard } = useAtlas();
  const [tab, setTab] = useState<'major' | 'vocab'>('major');
  const [chartExpandedMobile, setChartExpandedMobile] = useState(false);

  // Major System Lab state
  const [rawDigits, setRawDigits] = useState('1492');
  const [drillLen, setDrillLen] = useState<6 | 8 | 10>(6);
  const [drillTarget, setDrillTarget] = useState(() => generateDigits(6));
  const [drillPhase, setDrillPhase] = useState<'memorize' | 'recall'>('memorize');
  const [drillAnswer, setDrillAnswer] = useState('');
  const [drillChecked, setDrillChecked] = useState(false);

  // Vocab SM-2 state
  const [reviewIdx, setReviewIdx] = useState(0);
  const [showBack, setShowBack] = useState(false);
  const [addingVocab, setAddingVocab] = useState(false);
  const [vTerm, setVTerm] = useState('');
  const [vLang, setVLang] = useState('Spanish');
  const [vMeaning, setVMeaning] = useState('');
  const [vSound, setVSound] = useState('');
  const [vStory, setVStory] = useState('');

  const encodedChunks = useMemo(() => {
    const clean = rawDigits.replace(/\D/g, '');
    const pairs: { digits: string; sounds: string; peg: string }[] = [];
    for (let i = 0; i < clean.length; i += 2) {
      const slice = clean.slice(i, i + 2);
      const sounds = slice
        .split('')
        .map((d) => MAJOR_SYSTEM_DIGITS[Number(d)]?.sounds.split(',')[0].trim() || d)
        .join(' + ');
      const peg =
        slice.length === 2
          ? MAJOR_TWO_DIGIT_PEGS[slice] || slice
          : MAJOR_SYSTEM_DIGITS[Number(slice)]?.sampleWords[0] || slice;
      pairs.push({ digits: slice, sounds, peg });
    }
    return pairs;
  }, [rawDigits]);

  const today = todayISO();
  const dueCards = useMemo(
    () => state.vocabCards.filter((c) => c.nextReviewDate <= today),
    [state.vocabCards, today],
  );
  const reviewPool = dueCards.length > 0 ? dueCards : state.vocabCards;
  const activeCard = reviewPool[reviewIdx % reviewPool.length];

  const handleRateCard = (q: 1 | 3 | 4 | 5) => {
    if (!activeCard) return;
    updateVocabCard(applySM2(activeCard, q));
    setShowBack(false);
    setReviewIdx((i) => i + 1);
  };

  const handleAddVocab = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vTerm.trim() || !vMeaning.trim()) return;
    addVocabCard({
      id: `v-${Date.now()}`,
      term: vTerm.trim(),
      language: vLang.trim() || 'Vocabulary',
      meaning: vMeaning.trim(),
      soundAlike: vSound.trim() || 'Personal phonetic cue',
      visualStory: vStory.trim() || `Visualize a bizarre scene linking ${vTerm.trim()} with ${vMeaning.trim()}.`,
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewDate: today,
    });
    setAddingVocab(false);
    setVTerm('');
    setVMeaning('');
    setVSound('');
    setVStory('');
  };

  const startNumberDrill = (len: 6 | 8 | 10) => {
    setDrillLen(len);
    setDrillTarget(generateDigits(len));
    setDrillPhase('memorize');
    setDrillAnswer('');
    setDrillChecked(false);
  };

  const targetChunks = useMemo(() => {
    const out: { digits: string; peg: string }[] = [];
    for (let i = 0; i < drillTarget.length; i += 2) {
      const s = drillTarget.slice(i, i + 2);
      out.push({ digits: s, peg: MAJOR_TWO_DIGIT_PEGS[s] || s });
    }
    return out;
  }, [drillTarget]);

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <header className="atlas-sheet flex flex-col gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-[21px] font-extrabold text-[#131C2B] sm:text-[26px]">
            Major System Numbers &amp; Word Substitution
          </h1>
          <p className="mt-1 text-[13px] text-[#42526B] sm:text-[14px]">
            Encode digits into unforgettable objects (0–9 Phonetic Code) and lock foreign/technical vocabulary with SM-2 spaced repetition.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <button
            type="button"
            onClick={() => setTab('major')}
            className={`atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] px-3 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
              tab === 'major' ? 'bg-[#1D5FD6] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
            }`}
          >
            <Hash size={15} strokeWidth={2} absoluteStrokeWidth />
            Major (0–9)
          </button>
          <button
            type="button"
            onClick={() => setTab('vocab')}
            className={`atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] px-3 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
              tab === 'vocab' ? 'bg-[#1D5FD6] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
            }`}
          >
            <BookOpen size={15} strokeWidth={2} absoluteStrokeWidth />
            Vocab ({dueCards.length} Due)
          </button>
        </div>
      </header>

      {tab === 'major' ? (
        <div className="space-y-4 sm:space-y-5">
          {/* 0-9 Phonetic Code Reference Matrix (Pocket 5x2 key always visible on mobile; full guide expandable) */}
          <section className="atlas-sheet p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[16.5px] font-bold text-[#131C2B] sm:text-[18px]">0–9 Phonetic Major System</h2>
              <button
                type="button"
                onClick={() => setChartExpandedMobile((v) => !v)}
                aria-expanded={chartExpandedMobile}
                className="atlas-press inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[#C8D4E4] bg-[#F3F5F8] px-2.5 py-1 font-mono text-[11px] font-bold text-[#1D5FD6] sm:hidden"
              >
                {chartExpandedMobile ? 'Compact' : 'Full Guide'}
                {chartExpandedMobile ? <ChevronUp size={13} strokeWidth={2.2} absoluteStrokeWidth /> : <ChevronDown size={13} strokeWidth={2.2} absoluteStrokeWidth />}
              </button>
            </div>
            <p className="mt-1 hidden text-[13px] text-[#52637A] sm:block">
              Only consonant sounds count; vowels (A, E, I, O, U) and H, W, Y act as free glue to craft vivid nouns.
            </p>

            {/* Pocket 5x2 cheat grid on mobile when compact */}
            {!chartExpandedMobile && (
              <div className="mt-3 grid grid-cols-5 gap-1.5 sm:hidden">
                {MAJOR_SYSTEM_DIGITS.map((m) => (
                  <div key={m.digit} className="rounded-[6px] border border-[#DCE4F0] bg-[#F8FAFC] px-1.5 py-1.5 text-center">
                    <div className="tabular font-mono text-[14px] font-extrabold text-[#D94826]">{m.digit}</div>
                    <div className="truncate font-mono text-[10px] font-bold text-[#1D5FD6]">{m.sounds.split(',')[0]}</div>
                  </div>
                ))}
              </div>
            )}

            <div className={`mt-3.5 grid-cols-2 gap-2.5 sm:mt-4 sm:grid-cols-5 ${chartExpandedMobile ? 'grid' : 'hidden sm:grid'}`}>
              {MAJOR_SYSTEM_DIGITS.map((m) => (
                <div key={m.digit} className="rounded-[8px] border border-[#DCE4F0] bg-[#F8FAFC] p-3">
                  <div className="flex items-baseline justify-between">
                    <span className="tabular font-mono text-[22px] font-extrabold text-[#D94826]">{m.digit}</span>
                    <span className="font-mono text-[12px] font-bold text-[#1D5FD6]">{m.sounds}</span>
                  </div>
                  <div className="mt-1 text-[11.5px] leading-snug text-[#42526B]">{m.mnemonic}</div>
                  <div className="mt-1.5 font-mono text-[11px] font-semibold text-[#131C2B]">
                    {m.sampleWords.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-2">
            {/* Live Number -> Visual Peg Encoder */}
            <section className="atlas-blueprint p-4 sm:p-6">
              <h2 className="text-[18px] font-bold text-white sm:text-[19px]">Live Number-to-Story Encoder</h2>
              <p className="mt-1 text-[13px] text-[#A9C2E6]">
                Type any phone number, PIN, year (e.g., 1492, 1969), or constant to chunk it into concrete Major System objects.
              </p>

              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={rawDigits}
                onChange={(e) => setRawDigits(e.target.value)}
                placeholder="Enter digits (e.g., 1492)..."
                className="tabular mt-4 w-full rounded-[8px] border border-[#3B62A1] bg-[#0D1A30] px-4 py-3 font-mono text-[20px] font-bold tracking-[0.12em] text-white sm:text-[22px] sm:tracking-[0.14em]"
              />

              <div className="mt-4 flex flex-wrap gap-2 sm:gap-2.5">
                {encodedChunks.map((ch, idx) => (
                  <div
                    key={`${ch.digits}-${idx}`}
                    className="rounded-[8px] border border-[#345894] bg-[#162C52] px-3.5 py-2.5 text-center sm:px-4 sm:py-3"
                  >
                    <div className="tabular font-mono text-[18px] font-extrabold text-[#FF9B80] sm:text-[20px]">
                      {ch.digits}
                    </div>
                    <div className="font-mono text-[11px] text-[#95BDFB]">{ch.sounds}</div>
                    <div className="mt-1 font-display text-[14.5px] font-bold text-white sm:text-[15px]">{ch.peg}</div>
                  </div>
                ))}
              </div>
              {encodedChunks.length >= 2 && (
                <p className="mt-4 rounded-[8px] border border-[#2C4B7E] bg-[#0D1A30] p-3.5 text-[13.5px] leading-relaxed text-[#E4ECF7]">
                  <strong>Suggested Chain Story:</strong> Picture{' '}
                  {encodedChunks.map((c) => c.peg.toUpperCase()).join(' colliding dynamically into ')}.
                </p>
              )}
            </section>

            {/* Timed Digit Sequence Recall Drill */}
            <section className="atlas-sheet p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[19px]">Digit Sequence Recall Drill</h2>
                <div className="flex gap-1.5">
                  {([6, 8, 10] as const).map((len) => (
                    <button
                      key={len}
                      type="button"
                      onClick={() => startNumberDrill(len)}
                      className={`atlas-press tabular min-h-[36px] rounded-md px-2.5 py-1 font-mono text-[11px] font-bold sm:min-h-0 ${
                        drillLen === len ? 'bg-[#14243E] text-white' : 'bg-[#EFF3F8] text-[#42526B]'
                      }`}
                    >
                      {len}D
                    </button>
                  ))}
                </div>
              </div>

              {drillPhase === 'memorize' ? (
                <div className="mt-4 sm:mt-5">
                  <div className="rounded-[9px] border border-[#C8D4E4] bg-[#F8FAFC] p-4 text-center sm:p-5">
                    <div className="tabular break-all font-mono text-[24px] font-extrabold tracking-[0.12em] text-[#131C2B] sm:text-[34px] sm:tracking-[0.18em]">
                      {drillTarget}
                    </div>
                    <div className="mt-3 flex flex-wrap justify-center gap-1.5 sm:gap-2">
                      {targetChunks.map((tc, i) => (
                        <span
                          key={i}
                          className="rounded-md bg-[#EBF2FF] px-2.5 py-1 font-mono text-[11.5px] font-bold text-[#1D5FD6] sm:px-3 sm:text-[12px]"
                        >
                          {tc.digits} → {tc.peg}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDrillPhase('recall')}
                      className="atlas-press min-h-[44px] flex-1 rounded-[8px] bg-[#1D5FD6] py-2.5 text-[14px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0"
                    >
                      Hide Number &amp; Recall
                    </button>
                    <button
                      type="button"
                      onClick={() => startNumberDrill(drillLen)}
                      className="atlas-press inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-[#C8D4E4] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#42526B] sm:min-h-0"
                    >
                      <RefreshCw size={14} strokeWidth={2} absoluteStrokeWidth />
                      New
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-4 space-y-4 sm:mt-5">
                  <p className="text-[14px] text-[#42526B]">
                    Replay the Major System object chain in your mind and enter all {drillLen} digits:
                  </p>
                  <input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={drillAnswer}
                    onChange={(e) => setDrillAnswer(e.target.value.replace(/\D/g, ''))}
                    placeholder={`Enter ${drillLen} digits...`}
                    className="tabular w-full rounded-[8px] border border-[#B9C8DC] bg-white px-4 py-3 font-mono text-[22px] font-bold tracking-[0.14em] sm:text-[24px] sm:tracking-[0.18em]"
                  />
                  <div className="grid grid-cols-2 gap-2.5 sm:flex">
                    <button
                      type="button"
                      onClick={() => setDrillChecked(true)}
                      className="atlas-press min-h-[44px] rounded-[8px] bg-[#1D5FD6] px-5 py-2.5 text-[14px] font-bold text-white sm:min-h-0"
                    >
                      Verify
                    </button>
                    <button
                      type="button"
                      onClick={() => startNumberDrill(drillLen)}
                      className="atlas-press min-h-[44px] rounded-[8px] border border-[#C8D4E4] bg-[#F3F5F8] px-4 py-2.5 text-[13.5px] font-semibold text-[#131C2B] sm:min-h-0"
                    >
                      Next Sequence
                    </button>
                  </div>
                  {drillChecked && (
                    <div
                      className={`break-all rounded-[8px] p-4 font-mono text-[13.5px] font-bold sm:text-[14px] ${
                        drillAnswer === drillTarget ? 'bg-[#E8F6EF] text-[#116442]' : 'bg-[#FDF0EC] text-[#A83217]'
                      }`}
                    >
                      {drillAnswer === drillTarget
                        ? `PERFECT RECALL! ${drillTarget}`
                        : `TARGET: ${drillTarget} · YOURS: ${drillAnswer || '(empty)'}`}
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      ) : (
        /* TAB 2: WORD SUBSTITUTION + SM-2 SPACED REPETITION */
        <div className="grid grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-[1.25fr_1fr]">
          <section className="atlas-blueprint flex flex-col justify-between p-4 sm:p-6 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[18px] font-extrabold text-white sm:text-[20px]">SM-2 Spaced Repetition Queue</h2>
                <p className="mt-0.5 text-[13px] text-[#A9C2E6]">
                  {dueCards.length > 0
                    ? `${dueCards.length} cards due for active recall today`
                    : 'All cards caught up for today — reviewing full deck'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAddingVocab((v) => !v)}
                className="atlas-press inline-flex min-h-[40px] items-center gap-1.5 rounded-[7px] bg-[#D94826] px-3.5 py-2 text-[13px] font-bold text-white sm:min-h-0"
              >
                <Plus size={14} strokeWidth={2.2} absoluteStrokeWidth />
                Add Word
              </button>
            </div>

            {activeCard && (
              <div className="mt-4 rounded-[10px] border border-[#2C4B7E] bg-[#0D1B33] p-4 sm:mt-6 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded bg-[#1D5FD6] px-2.5 py-1 font-mono text-[11px] font-bold text-white uppercase">
                    {activeCard.language}
                  </span>
                  <span className="tabular font-mono text-[11px] text-[#95BDFB] sm:text-[11.5px]">
                    INT: {activeCard.intervalDays}D · NEXT: {activeCard.nextReviewDate}
                  </span>
                </div>

                <div className="mt-4 font-display text-[30px] font-extrabold text-white sm:mt-5 sm:text-[36px]">
                  {activeCard.term}
                </div>

                {showBack ? (
                  <div className="mt-4 space-y-3 border-t border-[#25406E] pt-4">
                    <div className="text-[19px] font-bold text-[#7BE0B5] sm:text-[20px]">{activeCard.meaning}</div>
                    <div className="font-mono text-[12.5px] font-bold text-[#FF9B80] sm:text-[13px]">
                      SOUND-ALIKE PROP: {activeCard.soundAlike}
                    </div>
                    <p className="text-[15px] leading-relaxed text-[#E8F1FF]">{activeCard.visualStory}</p>

                    <div className="grid grid-cols-2 gap-2 pt-3 sm:grid-cols-4">
                      <button
                        type="button"
                        onClick={() => handleRateCard(1)}
                        className="atlas-press min-h-[46px] rounded-[7px] bg-[#9B2C1B] py-2.5 text-[13.5px] font-bold text-white sm:min-h-0 sm:py-2 sm:text-[13px]"
                      >
                        Again (1d)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRateCard(3)}
                        className="atlas-press min-h-[46px] rounded-[7px] bg-[#9E5B08] py-2.5 text-[13.5px] font-bold text-white sm:min-h-0 sm:py-2 sm:text-[13px]"
                      >
                        Hard
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRateCard(4)}
                        className="atlas-press min-h-[46px] rounded-[7px] bg-[#1D5FD6] py-2.5 text-[13.5px] font-bold text-white sm:min-h-0 sm:py-2 sm:text-[13px]"
                      >
                        Good
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRateCard(5)}
                        className="atlas-press min-h-[46px] rounded-[7px] bg-[#147A50] py-2.5 text-[13.5px] font-bold text-white sm:min-h-0 sm:py-2 sm:text-[13px]"
                      >
                        Easy
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowBack(true)}
                    className="atlas-press mt-5 min-h-[48px] w-full rounded-[8px] bg-[#1D5FD6] py-3 text-[14.5px] font-bold text-white hover:bg-[#174EB3] sm:mt-6"
                  >
                    Reveal Meaning &amp; Sound-Alike Story
                  </button>
                )}
              </div>
            )}
          </section>

          <section className="atlas-sheet p-4 sm:p-6">
            {addingVocab ? (
              <form onSubmit={handleAddVocab} className="space-y-3.5">
                <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[19px]">Add Word Substitution Card</h2>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    required
                    value={vTerm}
                    onChange={(e) => setVTerm(e.target.value)}
                    placeholder="Word / Term"
                    className="rounded-[7px] border border-[#B9C8DC] px-3 py-2 text-[16px] sm:text-[13.5px]"
                  />
                  <input
                    value={vLang}
                    onChange={(e) => setVLang(e.target.value)}
                    placeholder="Language / Field"
                    className="rounded-[7px] border border-[#B9C8DC] px-3 py-2 text-[16px] sm:text-[13.5px]"
                  />
                </div>
                <input
                  required
                  value={vMeaning}
                  onChange={(e) => setVMeaning(e.target.value)}
                  placeholder="Exact Meaning"
                  className="w-full rounded-[7px] border border-[#B9C8DC] px-3 py-2 text-[16px] sm:text-[13.5px]"
                />
                <input
                  value={vSound}
                  onChange={(e) => setVSound(e.target.value)}
                  placeholder="Concrete Sound-Alike Prop (e.g., Tray Bean)"
                  className="w-full rounded-[7px] border border-[#B9C8DC] px-3 py-2 text-[16px] sm:text-[13.5px]"
                />
                <textarea
                  rows={3}
                  value={vStory}
                  onChange={(e) => setVStory(e.target.value)}
                  placeholder="Vivid visual story connecting prop to meaning..."
                  className="w-full rounded-[7px] border border-[#B9C8DC] px-3 py-2 text-[16px] sm:text-[13.5px]"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="atlas-press min-h-[44px] flex-1 rounded-[7px] bg-[#1D5FD6] px-4 py-2 text-[13.5px] font-bold text-white sm:min-h-0 sm:flex-initial"
                  >
                    Save Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddingVocab(false)}
                    className="atlas-press min-h-[44px] rounded-[7px] border border-[#C8D4E4] px-4 py-2 text-[13.5px] font-semibold text-[#42526B] sm:min-h-0"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div>
                <h2 className="text-[17px] font-bold text-[#131C2B] sm:text-[18px]">Limitless Ch. 13 Bonus Spanish Practice</h2>
                <p className="mt-1 text-[13px] text-[#52637A]">
                  One-tap add any of the 5 challenge words Jim Kwik leaves at the end of Chapter 13:
                </p>
                <div className="mt-3 space-y-2">
                  {SPANISH_CH13_SEEDS.map((seed) => {
                    const exists = state.vocabCards.some((c) => c.term === seed.term);
                    return (
                      <div
                        key={seed.term}
                        className="flex items-center justify-between gap-2 rounded-[8px] border border-[#DCE4F0] bg-[#F8FAFC] px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="text-[14px] font-bold text-[#131C2B]">
                            {seed.term} <span className="font-normal text-[#52637A]">— {seed.meaning}</span>
                          </div>
                          <div className="font-mono text-[11px] text-[#1D5FD6]">{seed.soundAlike}</div>
                        </div>
                        <button
                          type="button"
                          disabled={exists}
                          onClick={() =>
                            addVocabCard({
                              id: `seed-${seed.term}`,
                              ...seed,
                              intervalDays: 1,
                              easeFactor: 2.5,
                              repetitions: 0,
                              nextReviewDate: today,
                            })
                          }
                          className="atlas-press inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-md bg-[#14243E] px-3 py-1.5 text-[12px] font-bold text-white disabled:bg-[#E8F6EF] disabled:text-[#116442] sm:min-h-0 sm:px-2.5"
                        >
                          {exists ? (
                            <>
                              <CheckCircle2 size={12} strokeWidth={2.2} absoluteStrokeWidth />
                              Added
                            </>
                          ) : (
                            <>
                              <Plus size={12} strokeWidth={2.2} absoluteStrokeWidth />
                              Add
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
