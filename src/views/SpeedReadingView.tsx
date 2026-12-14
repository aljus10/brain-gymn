import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Gauge, Minus, Pause, Play, Plus, RotateCcw, Timer } from 'lucide-react';
import { SPEED_READING_PASSAGES } from '../data/frameworks';
import { todayISO, useAtlas } from '../store/useAtlasStore';

type StudioMode = 'pacer' | 'drill-4321' | 'assessment';

interface WakeLockSentinelLike {
  release(): Promise<void>;
}

export function SpeedReadingView() {
  const { state, addSpeedSession } = useAtlas();
  const [mode, setMode] = useState<StudioMode>('pacer');
  const [passageId, setPassageId] = useState(SPEED_READING_PASSAGES[0].id);
  const [customText, setCustomText] = useState('');
  const [useCustom, setUseCustom] = useState(false);

  // Visual Pacer controls
  const [wpm, setWpm] = useState(320);
  const [chunkSize, setChunkSize] = useState<1 | 2 | 3>(2);
  const [running, setRunning] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [showComprehension, setShowComprehension] = useState(false);
  const [countingCoach, setCountingCoach] = useState(false);

  // 4-3-2-1 Drill controls
  const [fastCycle, setFastCycle] = useState(true); // 60-45-30-15s quick cycle vs full 240-180-120-60s
  const [drillStage, setDrillStage] = useState<0 | 1 | 2 | 3>(0);
  const [drillRunning, setDrillRunning] = useState(false);
  const [drillSecondsLeft, setDrillSecondsLeft] = useState(60);

  // Baseline Assessment
  const [assessRunning, setAssessRunning] = useState(false);
  const [assessStartMs, setAssessStartMs] = useState<number | null>(null);
  const [assessWpmResult, setAssessWpmResult] = useState<number | null>(null);

  const activeWordRef = useRef<HTMLSpanElement | null>(null);

  const activePassage = useMemo(
    () => SPEED_READING_PASSAGES.find((p) => p.id === passageId) || SPEED_READING_PASSAGES[0],
    [passageId],
  );

  const sourceText = useCustom && customText.trim().length > 20 ? customText.trim() : activePassage.text;
  const words = useMemo(() => sourceText.split(/\s+/).filter(Boolean), [sourceText]);

  // Keep phone screen awake while Pacer or 4-3-2-1 timer is actively running
  const keepScreenAwake = running || drillRunning;
  useEffect(() => {
    if (!keepScreenAwake) return;
    let sentinel: WakeLockSentinelLike | null = null;
    const nav = navigator as Navigator & { wakeLock?: { request(type: 'screen'): Promise<WakeLockSentinelLike> } };

    const acquire = () => {
      nav.wakeLock
        ?.request('screen')
        .then((s) => {
          sentinel = s;
        })
        .catch(() => {});
    };

    acquire();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') acquire();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      sentinel?.release().catch(() => {});
    };
  }, [keepScreenAwake]);

  // Gently keep active paced word inside viewport on phone screens
  useEffect(() => {
    if (!running || mode !== 'pacer') return;
    activeWordRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [wordIndex, running, mode]);

  // Visual Pacer engine (moves by chunkSize at exact WPM cadence)
  useEffect(() => {
    if (!running || mode !== 'pacer') return;
    const msPerStep = Math.max(85, Math.round((60000 / wpm) * chunkSize));
    const id = window.setInterval(() => {
      setWordIndex((prev) => {
        const next = prev + chunkSize;
        if (next >= words.length) {
          setRunning(false);
          setShowComprehension(true);
          addSpeedSession({
            id: `sr-${Date.now()}`,
            date: todayISO(),
            wpm,
            mode: 'pacer',
            wordsRead: words.length,
          });
          return 0;
        }
        return next;
      });
    }, msPerStep);
    return () => window.clearInterval(id);
  }, [running, mode, wpm, chunkSize, words.length, addSpeedSession]);

  // 4-3-2-1 Drill Timer
  const stageDurations = fastCycle ? [60, 45, 30, 15] : [240, 180, 120, 60];
  const stageLabels = ['Phase 4 — Baseline Finish Line', 'Phase 3 — Push 33% Faster', 'Phase 2 — Double Speed', 'Phase 1 — Maximum Velocity'];

  useEffect(() => {
    if (!drillRunning || mode !== 'drill-4321') return;
    const id = window.setInterval(() => {
      setDrillSecondsLeft((s) => {
        if (s <= 1) {
          setDrillRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [drillRunning, mode]);

  const selectDrillStage = (idx: 0 | 1 | 2 | 3) => {
    setDrillStage(idx);
    setDrillRunning(false);
    setDrillSecondsLeft(stageDurations[idx]);
  };

  const handleToggleAssessment = () => {
    if (!assessRunning) {
      setAssessStartMs(Date.now());
      setAssessWpmResult(null);
      setAssessRunning(true);
    } else if (assessStartMs) {
      const elapsedSec = Math.max(3, (Date.now() - assessStartMs) / 1000);
      const computed = Math.round((words.length / elapsedSec) * 60);
      setAssessWpmResult(computed);
      setAssessRunning(false);
      addSpeedSession({
        id: `assess-${Date.now()}`,
        date: todayISO(),
        wpm: computed,
        mode: 'assessment',
        wordsRead: words.length,
      });
    }
  };

  const bestWpm = state.speedSessions.reduce((max, s) => Math.max(max, s.wpm), 0);

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <header className="atlas-sheet flex flex-col gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-[21px] font-extrabold text-[#131C2B] sm:text-[26px]">
            Speed Reading Studio (Limitless Ch. 14)
          </h1>
          <p className="mt-1 text-[13px] text-[#42526B] sm:text-[14px]">
            Eliminate regression and subvocalization using a smooth visual pacer, peripheral chunking, and the 4-3-2-1 speed drill.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
          {(
            [
              { id: 'pacer', label: 'Pacer', desktopLabel: 'Visual Pacer' },
              { id: 'drill-4321', label: '4-3-2-1', desktopLabel: '4-3-2-1 Drill' },
              { id: 'assessment', label: 'WPM Test', desktopLabel: 'Base WPM Test' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setMode(t.id);
                setRunning(false);
                setDrillRunning(false);
              }}
              className={`atlas-press min-h-[42px] rounded-[8px] px-2.5 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
                mode === t.id ? 'bg-[#1D5FD6] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
              }`}
            >
              <span className="sm:hidden">{t.label}</span>
              <span className="hidden sm:inline">{t.desktopLabel}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Passage Picker Bar (Horizontal single row on phone) */}
      <div className="atlas-sheet flex flex-col gap-2.5 px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-3.5">
        <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {SPEED_READING_PASSAGES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPassageId(p.id);
                setUseCustom(false);
                setWordIndex(0);
                setRunning(false);
                setShowComprehension(false);
              }}
              className={`atlas-press min-h-[38px] shrink-0 rounded-md px-3 py-1.5 text-[12.5px] font-bold sm:min-h-0 ${
                !useCustom && passageId === p.id
                  ? 'bg-[#14243E] text-white'
                  : 'border border-[#DCE4F0] bg-[#F8FAFC] text-[#42526B]'
              }`}
            >
              {p.title}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setUseCustom(true);
              setWordIndex(0);
              setRunning(false);
            }}
            className={`atlas-press min-h-[38px] shrink-0 rounded-md px-3 py-1.5 text-[12.5px] font-bold sm:min-h-0 ${
              useCustom ? 'bg-[#D94826] text-white' : 'border border-[#DCE4F0] bg-[#F8FAFC] text-[#42526B]'
            }`}
          >
            Paste Custom Text
          </button>
        </div>

        <div className="tabular font-mono text-[11.5px] font-bold text-[#1D5FD6] sm:text-[12px]">
          BEST LOGGED: {bestWpm ? `${bestWpm} WPM` : 'NO SESSIONS YET'}
        </div>
      </div>

      {useCustom && (
        <div className="atlas-sheet p-4">
          <label htmlFor="custom-reading-text" className="block text-[13px] font-semibold text-[#131C2B]">
            Paste any article or book excerpt to practice with the visual pacer:
          </label>
          <textarea
            id="custom-reading-text"
            rows={3}
            value={customText}
            onChange={(e) => {
              setCustomText(e.target.value);
              setWordIndex(0);
            }}
            placeholder="Paste at least 30 words here..."
            className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2 text-[16px] sm:text-[14px]"
          />
        </div>
      )}

      {/* TAB 1: VISUAL PACER */}
      {mode === 'pacer' && (
        <div className="grid grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-[1fr_320px]">
          <section className="atlas-blueprint p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-3 border-b border-[#284573] pb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Gauge size={18} strokeWidth={2} absoluteStrokeWidth className="text-[#FF9B80]" />
                <span className="tabular font-mono text-[17px] font-extrabold text-white sm:text-[18px]">{wpm} WPM</span>
                <span className="rounded bg-[#172B4D] px-2.5 py-1 font-mono text-[11px] font-bold text-[#95BDFB]">
                  {chunkSize}-WORD SPAN
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowComprehension(false);
                    setRunning((r) => !r);
                  }}
                  className="atlas-press inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[7px] bg-[#D94826] px-4 py-2 text-[13.5px] font-bold text-white hover:bg-[#B83A1C] sm:min-h-0 sm:flex-initial sm:text-[13px]"
                >
                  {running ? <Pause size={14} strokeWidth={2.2} absoluteStrokeWidth /> : <Play size={14} strokeWidth={2.2} absoluteStrokeWidth />}
                  {running ? 'Pause Pacer' : 'Start Pacer'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setWordIndex(0);
                    setShowComprehension(false);
                  }}
                  className="atlas-press inline-flex min-h-[44px] items-center justify-center gap-1 rounded-[7px] border border-[#345894] bg-[#172B4D] px-3.5 py-2 text-[13px] font-semibold text-white sm:min-h-0 sm:px-3"
                >
                  <RotateCcw size={13} strokeWidth={2} absoluteStrokeWidth />
                  Reset
                </button>
              </div>
            </div>

            {countingCoach && running && (
              <div className="mt-4 rounded-[7px] border border-[#3B62A1] bg-[#162C52] px-3.5 py-2 font-mono text-[12px] font-bold text-[#FF9B80] sm:px-4 sm:text-[12.5px]">
                SUBVOCALIZATION BREAKER: Quietly count "1... 2... 3... 4..." aloud while tracking the highlighted words!
              </div>
            )}

            {/* Illuminated Reading Canvas */}
            <div className="mt-4 rounded-[10px] border border-[#2C4B7E] bg-[#0D1A30] p-4 text-[16.5px] leading-[1.85] tracking-[0.005em] text-[#8DA9D4] sm:mt-5 sm:p-6 sm:text-[18px] sm:leading-[1.9]">
              {words.map((word, idx) => {
                const isActive = idx >= wordIndex && idx < wordIndex + chunkSize;
                const isLeadActive = idx === wordIndex;
                const isPast = idx < wordIndex;
                return (
                  <span
                    key={`${word}-${idx}`}
                    ref={isLeadActive ? activeWordRef : undefined}
                    className={`mr-1.5 inline-block rounded px-0.5 transition-colors duration-75 ${
                      isActive
                        ? 'bg-[#D94826] font-bold text-white'
                        : isPast
                          ? 'text-[#6A84AD]'
                          : 'text-[#C8DCF7]'
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </div>

            {showComprehension && !useCustom && (
              <div className="mt-4 rounded-[9px] border border-[#147A50] bg-[#113127] p-4 text-[14px] text-[#E6FAF0] sm:mt-5">
                <div className="flex items-center gap-2 font-bold text-[#7BE0B5]">
                  <CheckCircle2 size={16} strokeWidth={2} absoluteStrokeWidth />
                  Session Logged at {wpm} WPM! Quick Comprehension Check:
                </div>
                <p className="mt-2 font-semibold">{activePassage.comprehensionQuestion}</p>
                <p className="mt-1.5 text-[13px] text-[#B7E4CE]">Key takeaway: {activePassage.answerHint}</p>
              </div>
            )}
          </section>

          {/* Pacer Controls & History */}
          <aside className="atlas-sheet flex flex-col justify-between p-4 sm:p-5">
            <div className="space-y-4 sm:space-y-5">
              <div>
                <h2 className="text-[17px] font-bold text-[#131C2B]">Pacer Calibration</h2>
                <label htmlFor="wpm-slider" className="mt-3 flex items-center justify-between text-[13px] font-semibold text-[#131C2B]">
                  <span>Target Speed</span>
                  <span className="tabular font-mono text-[#1D5FD6]">{wpm} WPM</span>
                </label>

                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease WPM by 20"
                    disabled={wpm <= 180}
                    onClick={() => setWpm((v) => Math.max(180, v - 20))}
                    className="atlas-press flex h-10 w-10 shrink-0 items-center justify-center rounded-[7px] border border-[#C8D4E4] bg-[#F3F5F8] text-[#131C2B] disabled:opacity-40 sm:h-8 sm:w-8"
                  >
                    <Minus size={14} strokeWidth={2.2} absoluteStrokeWidth />
                  </button>
                  <input
                    id="wpm-slider"
                    type="range"
                    min={180}
                    max={850}
                    step={20}
                    value={wpm}
                    onChange={(e) => setWpm(Number(e.target.value))}
                    className="h-8 flex-1 accent-[#1D5FD6]"
                  />
                  <button
                    type="button"
                    aria-label="Increase WPM by 20"
                    disabled={wpm >= 850}
                    onClick={() => setWpm((v) => Math.min(850, v + 20))}
                    className="atlas-press flex h-10 w-10 shrink-0 items-center justify-center rounded-[7px] border border-[#C8D4E4] bg-[#F3F5F8] text-[#131C2B] disabled:opacity-40 sm:h-8 sm:w-8"
                  >
                    <Plus size={14} strokeWidth={2.2} absoluteStrokeWidth />
                  </button>
                </div>

                <div className="mt-1 flex justify-between font-mono text-[10.5px] text-[#52637A]">
                  <span>180 Base</span>
                  <span>350 No-Subvoc</span>
                  <span>850 Sprint</span>
                </div>
              </div>

              <div>
                <div className="text-[13px] font-semibold text-[#131C2B]">Peripheral Vision Chunk Size</div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {([1, 2, 3] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setChunkSize(sz)}
                      className={`atlas-press min-h-[42px] rounded-[7px] py-2 font-mono text-[12px] font-bold sm:min-h-0 ${
                        chunkSize === sz ? 'bg-[#14243E] text-white' : 'border border-[#C8D4E4] bg-[#F8FAFC] text-[#42526B]'
                      }`}
                    >
                      {sz} WORD{sz > 1 ? 'S' : ''}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex min-h-[52px] cursor-pointer items-start gap-2.5 rounded-[8px] border border-[#DCE4F0] bg-[#F8FAFC] p-3 text-[13px]">
                <input
                  type="checkbox"
                  checked={countingCoach}
                  onChange={(e) => setCountingCoach(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#1D5FD6]"
                />
                <span>
                  <strong className="text-[#131C2B]">Subvocalization Counting Coach</strong>
                  <span className="block text-[12px] text-[#52637A]">Prompt quiet 1-2-3-4 counting to silence inner speech.</span>
                </span>
              </label>
            </div>

            <div className="mt-5 border-t border-[#E2EAF3] pt-4">
              <div className="font-mono text-[11px] font-bold text-[#52637A] uppercase">
                Recent WPM Log ({state.speedSessions.length})
              </div>
              <div className="mt-2 space-y-1.5">
                {state.speedSessions.slice(0, 5).map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between rounded bg-[#F8FAFC] px-2.5 py-1.5 font-mono text-[12px]"
                  >
                    <span className="tabular font-bold text-[#1D5FD6]">{s.wpm} WPM</span>
                    <span className="text-[#52637A]">{s.mode.toUpperCase()}</span>
                    <span className="tabular text-[#52637A]">{s.date}</span>
                  </div>
                ))}
                {state.speedSessions.length === 0 && (
                  <div className="text-[12.5px] text-[#52637A]">Finish one pacer pass or base test to record your speed.</div>
                )}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 2: 4-3-2-1 HIGHWAY EFFECT DRILL */}
      {mode === 'drill-4321' && (
        <section className="atlas-sheet mx-auto max-w-3xl p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[19px] font-bold text-[#131C2B] sm:text-[21px]">The 4-3-2-1 Speed Expansion Drill</h2>
              <p className="mt-1 text-[13px] text-[#42526B] sm:text-[13.5px]">
                Read a physical book or passage to a "finish line" in Phase 4, then push your finger across that exact same section in 3, 2, and 1 to trigger the Highway Effect.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const nextFast = !fastCycle;
                setFastCycle(nextFast);
                setDrillRunning(false);
                setDrillSecondsLeft((nextFast ? [60, 45, 30, 15] : [240, 180, 120, 60])[drillStage]);
              }}
              className="atlas-press min-h-[40px] rounded-[7px] border border-[#C8D4E4] bg-[#F3F5F8] px-3 py-1.5 font-mono text-[11px] font-bold text-[#131C2B] sm:min-h-0 sm:text-[11.5px]"
            >
              CADENCE: {fastCycle ? 'QUICK (60/45/30/15s)' : 'FULL BOOK (4/3/2/1m)'}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2 sm:mt-5 sm:gap-2.5">
            {([0, 1, 2, 3] as const).map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => selectDrillStage(idx)}
                className={`atlas-press min-h-[58px] rounded-[8px] border p-2.5 text-left sm:p-3 ${
                  drillStage === idx
                    ? 'border-[#D94826] bg-[#FDF0EC]'
                    : 'border-[#DCE4F0] bg-[#F8FAFC] hover:border-[#9EB5D6]'
                }`}
              >
                <div className="tabular font-mono text-[18px] font-extrabold text-[#131C2B]">
                  {4 - idx}
                </div>
                <div className="font-mono text-[10.5px] font-semibold text-[#52637A] sm:text-[11px]">
                  {fastCycle ? `${stageDurations[idx]}S` : `${4 - idx}M`}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-[10px] border border-[#284573] bg-[#10203A] p-5 text-center text-white sm:mt-6 sm:p-6">
            <div className="font-mono text-[11.5px] font-bold text-[#95BDFB] sm:text-[12px]">
              {stageLabels[drillStage].toUpperCase()}
            </div>
            <div className="tabular mt-2 flex items-center justify-center gap-2.5 font-mono text-[44px] font-extrabold sm:gap-3 sm:text-[56px]">
              <Timer size={32} strokeWidth={2} absoluteStrokeWidth className="text-[#FF9B80] sm:h-[38px] sm:w-[38px]" />
              {String(Math.floor(drillSecondsLeft / 60)).padStart(2, '0')}:
              {String(drillSecondsLeft % 60).padStart(2, '0')}
            </div>

            <div className="mt-5 flex justify-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setDrillRunning((r) => !r)}
                className="atlas-press inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-[8px] bg-[#D94826] px-5 py-2.5 text-[14px] font-bold text-white sm:min-h-0 sm:flex-initial sm:px-6"
              >
                {drillRunning ? <Pause size={15} strokeWidth={2.2} absoluteStrokeWidth /> : <Play size={15} strokeWidth={2.2} absoluteStrokeWidth />}
                {drillRunning ? 'Pause Timer' : 'Start Timer'}
              </button>
              <button
                type="button"
                onClick={() => selectDrillStage(drillStage)}
                className="atlas-press min-h-[46px] rounded-[8px] border border-[#345894] bg-[#172B4D] px-4 py-2.5 text-[13.5px] font-semibold text-white sm:min-h-0"
              >
                Reset
              </button>
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: BASE WPM ASSESSMENT */}
      {mode === 'assessment' && (
        <section className="atlas-sheet mx-auto max-w-3xl p-4 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[19px] font-bold text-[#131C2B] sm:text-[21px]">Base Reading Rate Assessment</h2>
              <p className="mt-1 text-[13px] text-[#42526B] sm:text-[13.5px]">
                Tap Start, read the {words.length}-word passage comfortably with full comprehension, then tap Finished to log your exact WPM.
              </p>
            </div>
            <button
              type="button"
              onClick={handleToggleAssessment}
              className={`atlas-press min-h-[46px] w-full rounded-[8px] px-5 py-2.5 text-[14px] font-bold text-white sm:min-h-0 sm:w-auto ${
                assessRunning ? 'bg-[#D94826] hover:bg-[#B83A1C]' : 'bg-[#1D5FD6] hover:bg-[#174EB3]'
              }`}
            >
              {assessRunning ? 'Finished Reading — Compute WPM' : 'Start Base Rate Test'}
            </button>
          </div>

          {assessWpmResult !== null && (
            <div className="mt-4 rounded-[8px] border border-[#147A50] bg-[#E8F6EF] p-4 font-mono text-[14px] font-bold text-[#116442] sm:text-[15px]">
              RECORDED BASE RATE: {assessWpmResult} WPM ({words.length} WORDS) — SAVED TO LOG!
            </div>
          )}

          <article className="mt-4 rounded-[10px] border border-[#DCE4F0] bg-[#F8FAFC] p-4 text-[16px] leading-[1.75] text-[#131C2B] sm:mt-5 sm:p-6 sm:text-[16.5px]">
            {sourceText}
          </article>
        </section>
      )}
    </div>
  );
}
