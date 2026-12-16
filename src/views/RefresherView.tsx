import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  EyeOff,
  Flame,
  MapPin,
  Play,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SUPERBRAIN_30_DAYS } from '../data/quest30';
import { todayISO, useAtlas } from '../store/useAtlasStore';
import { useHorizontalSwipe } from '../hooks/useHorizontalSwipe';
import type { RouteId } from '../types/atlas';

interface RefresherViewProps {
  onNavigate: (route: RouteId) => void;
}

const STORY_PREVIEW_BEATS = [
  { num: '01', cue: 'Hydrant (H)', verb: 'BLASTS', scene: 'A colossal red fire hydrant rockets pressurized water into orbit.' },
  { num: '02', cue: 'Balloons (He)', verb: 'LIFTS', scene: '1,000 squeaking helium balloons rip the hydrant straight skyward.' },
  { num: '03', cue: 'Batteries (Li)', verb: 'SMASHES', scene: 'Exploding copper lithium batteries slam into the floating balloons.' },
  { num: '04', cue: 'Barrels (Be)', verb: 'LAUNCHES', scene: 'Emerald oak barrels cannon-launch the batteries from the street below.' },
];

export function RefresherView({ onNavigate }: RefresherViewProps) {
  const { state, setActiveDay, toggleCompleteDay, saveDayReflection } = useAtlas();
  const [selectedPart, setSelectedPart] = useState<number | 'all'>('all');
  const [selectedStationId, setSelectedStationId] = useState<string>(state.palaces[0]?.stations[0]?.id || 's1');
  const [recallTestMode, setRecallTestMode] = useState(false);
  const [hookRevealed, setHookRevealed] = useState(false);
  const [storyBeatIdx, setStoryBeatIdx] = useState(0);

  const currentLesson = useMemo(
    () => SUPERBRAIN_30_DAYS.find((d) => d.day === state.activeDay) || SUPERBRAIN_30_DAYS[0],
    [state.activeDay],
  );

  const isCompleted = state.completedDays.includes(currentLesson.day);
  const reflection = state.dayReflections[currentLesson.day] || '';
  const latestWpm = state.speedSessions[0]?.wpm;
  const todayKeys = state.habitLogs[todayISO()]?.keysCompleted.length ?? 0;

  const primaryPalace = state.palaces[0];
  const stations = primaryPalace?.stations || [];
  const activeStationIdx = Math.max(
    0,
    stations.findIndex((s) => s.id === selectedStationId),
  );
  const activeStation = stations[activeStationIdx] || stations[0] || null;
  const cleanLocationName = (primaryPalace?.location || 'Living Room').replace(/\s*\(Clockwise Route\)/i, '');

  const filteredDays = useMemo(() => {
    if (selectedPart === 'all') return SUPERBRAIN_30_DAYS;
    return SUPERBRAIN_30_DAYS.filter((d) => d.partNumber === selectedPart);
  }, [selectedPart]);

  const conduitSwipe = useHorizontalSwipe(
    () => setStoryBeatIdx((i) => Math.min(STORY_PREVIEW_BEATS.length - 1, i + 1)),
    () => setStoryBeatIdx((i) => Math.max(0, i - 1)),
  );

  return (
    <div className="space-y-3.5 sm:space-y-4">
      {/* Top Architectural Header Sheet */}
      <header
        className={`atlas-sheet recall-dim flex flex-col gap-3 px-4 py-3.5 sm:px-5 sm:py-4 lg:flex-row lg:items-center lg:justify-between ${
          recallTestMode ? 'opacity-45 hover:opacity-100' : 'opacity-100'
        }`}
      >
        <div className="min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h1 className="text-[20px] leading-[1.22] font-extrabold text-[#131C2B] sm:text-[26px]">
              Day {String(currentLesson.day).padStart(2, '0')}: {currentLesson.title}
            </h1>
            {/* Quick Mobile Day Stepper for one-thumb browsing */}
            <div className="flex shrink-0 items-center gap-1 lg:hidden">
              <button
                type="button"
                disabled={currentLesson.day <= 1}
                onClick={() => setActiveDay(currentLesson.day - 1)}
                aria-label="Previous quest day"
                className="atlas-press flex h-9 w-9 items-center justify-center rounded-[7px] border border-[#C8D4E4] bg-[#F3F5F8] text-[#131C2B] disabled:opacity-35"
              >
                <ArrowLeft size={15} strokeWidth={2.2} absoluteStrokeWidth />
              </button>
              <button
                type="button"
                disabled={currentLesson.day >= 30}
                onClick={() => setActiveDay(currentLesson.day + 1)}
                aria-label="Next quest day"
                className="atlas-press flex h-9 w-9 items-center justify-center rounded-[7px] border border-[#C8D4E4] bg-[#F3F5F8] text-[#131C2B] disabled:opacity-35"
              >
                <ArrowRight size={15} strokeWidth={2.2} absoluteStrokeWidth />
              </button>
            </div>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-[#42526B] sm:gap-x-2.5 sm:text-[13px]">
            <span className="font-semibold text-[#1D5FD6]">{currentLesson.partName}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] sm:text-[11.5px]">
              <Clock size={12} strokeWidth={2} absoluteStrokeWidth />
              {currentLesson.durationMin} MIN
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[11.5px] text-[#52637A] sm:text-[12px]">{currentLesson.sourceTag}</span>
          </div>
        </div>

        {/* Compact 4-up strip on phones so briefing + CTA stay immediately reachable */}
        <div className="grid grid-cols-4 gap-2 border-t border-[#DCE4F0] pt-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-5 sm:pt-3 lg:shrink-0 lg:border-t-0 lg:pt-0">
          <div className="sm:border-l sm:border-[#C8D4E4] sm:pl-4 sm:first:border-l-0 sm:first:pl-0 lg:first:border-l lg:first:pl-4">
            <div className="font-mono text-[9.5px] font-semibold tracking-[0.04em] text-[#52637A] uppercase sm:text-[10.5px]">
              Streak
            </div>
            <div className="tabular mt-0.5 flex items-center gap-1 font-mono text-[15px] font-bold text-[#131C2B] sm:gap-1.5 sm:text-[19px]">
              <Flame size={13} strokeWidth={2.2} absoluteStrokeWidth className="shrink-0 text-[#D94826]" />
              {String(state.streakDays).padStart(2, '0')}D
            </div>
          </div>

          <div className="border-l border-[#DCE4F0] pl-2 sm:border-[#C8D4E4] sm:pl-4">
            <div className="font-mono text-[9.5px] font-semibold tracking-[0.04em] text-[#52637A] uppercase sm:text-[10.5px]">
              Reading
            </div>
            {latestWpm ? (
              <div className="tabular mt-0.5 font-mono text-[15px] font-bold text-[#131C2B] sm:text-[19px]">
                {latestWpm}
                <span className="hidden sm:inline"> WPM</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('speed-reading')}
                className="atlas-press mt-0.5 inline-flex items-center gap-0.5 font-mono text-[12.5px] font-bold text-[#1D5FD6] hover:text-[#14449E] sm:gap-1 sm:text-[14px]"
              >
                <span>Test</span>
                <span className="hidden sm:inline">WPM</span>
                <ArrowRight size={12} strokeWidth={2.2} absoluteStrokeWidth />
              </button>
            )}
          </div>

          <div className="border-l border-[#DCE4F0] pl-2 sm:border-[#C8D4E4] sm:pl-4">
            <div className="font-mono text-[9.5px] font-semibold tracking-[0.04em] text-[#52637A] uppercase sm:text-[10.5px]">
              10 Keys
            </div>
            <button
              type="button"
              onClick={() => onNavigate('habits')}
              className="atlas-press tabular mt-0.5 block font-mono text-[15px] font-bold text-[#131C2B] hover:text-[#1D5FD6] sm:text-[19px]"
            >
              {String(todayKeys).padStart(2, '0')}/10
            </button>
          </div>

          <div className="border-l border-[#DCE4F0] pl-2 sm:border-[#C8D4E4] sm:pl-4">
            <div className="font-mono text-[9.5px] font-semibold tracking-[0.04em] text-[#52637A] uppercase sm:text-[10.5px]">
              Palaces
            </div>
            <div className="tabular mt-0.5 font-mono text-[15px] font-bold text-[#131C2B] sm:text-[19px]">
              {String(state.palaces.length).padStart(2, '0')}
              <span className="hidden sm:inline"> MAPS</span>
            </div>
          </div>
        </div>
      </header>

      {/* Two-Column Primary Workbench */}
      <div className="grid grid-cols-1 gap-3.5 sm:gap-4 xl:grid-cols-[1.12fr_1fr]">
        {/* Left: Active Refresher Briefing with Flush Drafting Conduit (zero nested cards) */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={currentLesson.day}
            initial={{ opacity: 0, transform: 'translateY(6px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            exit={{ opacity: 0, transform: 'translateY(-6px)' }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className={`atlas-sheet recall-dim flex flex-col justify-between p-4 sm:p-5 ${
              recallTestMode ? 'opacity-45 hover:opacity-100' : 'opacity-100'
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[19px]">Refresher Briefing &amp; Mechanics</h2>
                <span className="rounded-md bg-[#EBF2FF] px-2.5 py-1 font-mono text-[11px] font-bold text-[#1D5FD6]">
                  {currentLesson.coreFormula}
                </span>
              </div>

              <p className="mt-2.5 max-w-[68ch] text-[14px] leading-[1.55] text-[#42526B]">
                {currentLesson.summary}
              </p>

              {/* Flush Vertical Drafting Conduit (continuous hairline spine linking vermilion nodes) */}
              <div className="relative mt-3 border-t border-[#DCE4F0] pt-1">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 bottom-4 left-[4.5px] w-px bg-[#9EB5D6]"
                />
                <ul className="space-y-0">
                  {currentLesson.keyPoints.map((point, index) => (
                    <li
                      key={index}
                      className="relative flex items-start gap-3 border-b border-[#E6EDF6] py-2 text-[13.5px] leading-[1.45] text-[#131C2B] sm:text-[13px]"
                    >
                      <span
                        aria-hidden="true"
                        className="relative z-10 mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#D94826] ring-2 ring-white"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Inline Story Conduit Preview (tap or swipe on mobile) */}
              <div {...conduitSwipe} className="mt-3 border-b border-[#E6EDF6] pb-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <span className="font-mono text-[11px] font-bold tracking-[0.04em] text-[#1D5FD6] uppercase">
                    Story Conduit · Tap or Swipe Pin
                  </span>
                  <div className="flex items-center gap-1">
                    {STORY_PREVIEW_BEATS.map((beat, idx) => {
                      const active = idx === storyBeatIdx;
                      return (
                        <div key={beat.num} className="inline-flex flex-1 items-center sm:flex-initial">
                          <button
                            type="button"
                            onClick={() => setStoryBeatIdx(idx)}
                            className={`tabular inline-flex min-h-[38px] w-full items-center justify-center gap-1 rounded-[6px] px-2.5 py-1 font-mono text-[11.5px] font-bold transition-[transform] duration-150 ease-out enabled:active:scale-[0.96] sm:min-h-0 sm:w-auto sm:rounded-[5px] sm:px-2 sm:py-0.5 sm:text-[11px] ${
                              active
                                ? 'bg-[#D94826] text-white'
                                : 'bg-[#EFF3F8] text-[#42526B] hover:bg-[#E1E8F2]'
                            }`}
                          >
                            <span>{beat.num}</span>
                            <span className="hidden sm:inline">{beat.cue}</span>
                          </button>
                          {idx < STORY_PREVIEW_BEATS.length - 1 && (
                            <span aria-hidden="true" className="mx-1 hidden h-px w-2.5 bg-[#9EB5D6] sm:block" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="mt-2.5 flex items-baseline gap-2 text-[13px] leading-snug text-[#131C2B] sm:mt-2 sm:text-[12.5px]">
                  <span className="shrink-0 rounded bg-[#14243E] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FF9B80]">
                    {STORY_PREVIEW_BEATS[storyBeatIdx].verb}
                  </span>
                  <span>
                    <strong>{STORY_PREVIEW_BEATS[storyBeatIdx].cue}:</strong> {STORY_PREVIEW_BEATS[storyBeatIdx].scene}
                  </span>
                </div>
              </div>

              {/* Active Recall Prompt */}
              <div className="mt-3">
                <label
                  htmlFor={`day-reflection-${currentLesson.day}`}
                  className="block text-[12.5px] font-semibold text-[#131C2B] sm:text-[12px]"
                >
                  Active Recall Prompt: {currentLesson.actionPrompt}
                </label>
                <textarea
                  id={`day-reflection-${currentLesson.day}`}
                  rows={2}
                  value={reflection}
                  onChange={(e) => saveDayReflection(currentLesson.day, e.target.value)}
                  placeholder="Write your quick teach-back note or visual hook here (auto-saved locally)..."
                  className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] text-[#131C2B] placeholder:text-[#64748B] focus:border-[#1D5FD6] focus:outline-none sm:rows-1 sm:py-1.5 sm:text-[13px]"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-[#E2EAF3] pt-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate(currentLesson.linkedRoute)}
                className="atlas-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#1D5FD6] py-2 ps-4 pe-3.5 text-[14px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0 sm:w-auto sm:text-[13.5px]"
              >
                <Play size={14} strokeWidth={2.2} absoluteStrokeWidth className="translate-x-px" />
                <span>{currentLesson.linkedLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleCompleteDay(currentLesson.day)}
                className={`atlas-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] border px-3.5 py-2 text-[14px] font-bold sm:min-h-0 sm:w-auto sm:text-[13.5px] ${
                  isCompleted
                    ? 'border-[#147A50] bg-[#E8F6EF] text-[#116442] hover:bg-[#D7EFE3]'
                    : 'border-[#C8D4E4] bg-[#F3F5F8] text-[#131C2B] hover:bg-[#E7ECF4]'
                }`}
              >
                <CheckCircle2 size={15} strokeWidth={2} absoluteStrokeWidth />
                <span>{isCompleted ? `Day ${currentLesson.day} Completed` : `Mark Day ${currentLesson.day} Complete`}</span>
              </button>
            </div>
          </motion.section>
        </AnimatePresence>

        {/* Right: Genuine Architectural SVG Loci Floorplan Board */}
        <section className="atlas-blueprint flex flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[17px] font-bold text-[#EEF4FD] sm:text-[18px]">
                Loci Floorplan · {cleanLocationName}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setRecallTestMode((r) => !r);
                  setHookRevealed(false);
                }}
                aria-pressed={recallTestMode}
                className={`atlas-press inline-flex min-h-[36px] items-center gap-1.5 rounded-[6px] px-3 py-1.5 font-mono text-[11px] font-bold sm:min-h-0 sm:px-2.5 sm:py-1 ${
                  recallTestMode
                    ? 'bg-[#D94826] text-white'
                    : 'border border-[#345894] bg-[#172B4D] text-[#C8DCF7] hover:bg-[#213B69]'
                }`}
              >
                {recallTestMode ? (
                  <Eye size={12} strokeWidth={2.2} absoluteStrokeWidth />
                ) : (
                  <EyeOff size={12} strokeWidth={2.2} absoluteStrokeWidth />
                )}
                <span>{recallTestMode ? 'EXIT RECALL' : 'TEST RECALL'}</span>
              </button>
            </div>

            {/* Interactive SVG Architectural Room Schematic (44x44 touch target centered on crisp 28x28 pin) */}
            <div className="blueprint-grid relative mt-3 h-[218px] w-full overflow-hidden rounded-[8px] border border-[#2C4D82]">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {/* Room outer structural walls */}
                <rect x="6" y="7" width="88" height="86" fill="none" stroke="#4D77B8" strokeWidth="0.7" />
                {/* Architectural entry doorway arc bottom-left */}
                <path d="M 10 93 A 9 9 0 0 1 19 84" fill="none" stroke="#6B94D4" strokeWidth="0.55" strokeDasharray="1.4 1" />
                {/* Coordinate axis ticks */}
                {[20, 40, 60, 80].map((tick) => (
                  <g key={tick}>
                    <line x1={tick} y1="7" x2={tick} y2="9.5" stroke="#4D77B8" strokeWidth="0.45" />
                    <line x1="6" y1={tick} x2="8.5" y2={tick} stroke="#4D77B8" strokeWidth="0.45" />
                  </g>
                ))}
                {/* Clockwise route conduit vectors */}
                {stations.map((st, idx) => {
                  const next = stations[idx + 1];
                  if (!next) return null;
                  const activeSeg = idx === activeStationIdx || idx + 1 === activeStationIdx;
                  return (
                    <line
                      key={st.id}
                      x1={st.x}
                      y1={st.y}
                      x2={next.x}
                      y2={next.y}
                      stroke={activeSeg ? '#D94826' : '#4E79BC'}
                      strokeWidth={activeSeg ? '1.1' : '0.55'}
                      strokeDasharray={activeSeg ? 'none' : '1.8 1.4'}
                    />
                  );
                })}
              </svg>

              {/* Interactive Numbered Coordinate Pins with 44x44 thumb hit area */}
              {stations.map((st) => {
                const isSel = activeStation?.id === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setSelectedStationId(st.id);
                      setHookRevealed(false);
                    }}
                    title={`Locus ${String(st.order).padStart(2, '0')} — ${st.landmark}`}
                    aria-label={`Select Locus ${st.order}: ${st.landmark}`}
                    style={{ left: `${st.x}%`, top: `${st.y}%` }}
                    className={`atlas-press absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center ${
                      isSel ? 'z-20' : 'z-10'
                    }`}
                  >
                    <span
                      className={`tabular flex h-7 w-7 items-center justify-center rounded-[6px] border font-mono text-[11px] font-extrabold ${
                        isSel
                          ? 'border-white bg-[#D94826] text-white'
                          : 'border-[#5B86C9] bg-[#14294A] text-[#DCE9FF] hover:border-[#9CC2FC] hover:bg-[#1D3E70]'
                      }`}
                    >
                      {String(st.order).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Single Flush Station Readout Strip */}
            {activeStation && (
              <div className="mt-3 border-t border-[#264373] pt-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="font-display text-[15.5px] font-bold text-white sm:text-[16px]">
                    <span className="tabular mr-2 font-mono text-[12px] text-[#FF9B80]">
                      {String(activeStation.order).padStart(2, '0')}
                    </span>
                    {activeStation.landmark}
                    {(!recallTestMode || hookRevealed) && (
                      <span className="ml-2 font-sans text-[13.5px] font-semibold text-[#95BDFB]">
                        — {activeStation.topic}
                      </span>
                    )}
                  </div>
                  <span className="tabular font-mono text-[11px] text-[#8EB0DF]">
                    X:{activeStation.x} Y:{activeStation.y}
                  </span>
                </div>

                {recallTestMode && !hookRevealed ? (
                  <div className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[13px] text-[#A9C2E6]">
                      Picture <strong>{activeStation.landmark}</strong> in your mind. What topic &amp; scene sit here?
                    </p>
                    <button
                      type="button"
                      onClick={() => setHookRevealed(true)}
                      className="atlas-press min-h-[40px] shrink-0 rounded-[6px] bg-[#D94826] px-3.5 py-2 font-mono text-[11.5px] font-bold text-white hover:bg-[#B83A1C] sm:min-h-0 sm:py-1.5"
                    >
                      Reveal Hook
                    </button>
                  </div>
                ) : (
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-[#CBD8ED]">{activeStation.vividHook}</p>
                )}
              </div>
            )}
          </div>

          {/* Story Mode & Palace Quick Jump Footer */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#264373] pt-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('story-periodic')}
                className="atlas-press inline-flex min-h-[38px] items-center gap-1.5 rounded-[6px] border border-[#345894] bg-[#172B4D] px-3 py-1.5 text-[12px] font-semibold text-[#E8F1FF] hover:bg-[#203A66] sm:min-h-0 sm:px-2.5"
              >
                <Sparkles size={13} strokeWidth={2} absoluteStrokeWidth className="text-[#FF9B80]" />
                Periodic Stories
              </button>
              <button
                type="button"
                onClick={() => onNavigate('story-math')}
                className="atlas-press inline-flex min-h-[38px] items-center gap-1.5 rounded-[6px] border border-[#345894] bg-[#172B4D] px-3 py-1.5 text-[12px] font-semibold text-[#E8F1FF] hover:bg-[#203A66] sm:min-h-0 sm:px-2.5"
              >
                <Compass size={13} strokeWidth={2} absoluteStrokeWidth className="text-[#90B8F8]" />
                Math Pegs
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('memory-palace')}
              className="atlas-press inline-flex min-h-[38px] items-center gap-1 font-mono text-[11.5px] font-bold text-[#95BDFB] hover:text-white sm:min-h-0"
            >
              <MapPin size={13} strokeWidth={2} absoluteStrokeWidth />
              WALK PALACE
              <ArrowRight size={13} strokeWidth={2} absoluteStrokeWidth />
            </button>
          </div>
        </section>
      </div>

      {/* Bottom 30-Day Quest Progression Strip */}
      <section
        className={`atlas-sheet recall-dim px-4 py-3.5 sm:px-5 ${
          recallTestMode ? 'opacity-45 hover:opacity-100' : 'opacity-100'
        }`}
      >
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2 className="text-[15px] font-bold text-[#131C2B]">
              30-Day Superbrain Quest Map
            </h2>
            <span className="tabular font-mono text-[12px] font-bold text-[#1D5FD6]">
              {state.completedDays.length}/30 COMPLETED
            </span>
          </div>

          <div
            className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:gap-1 sm:pb-0"
            role="group"
            aria-label="Filter quest days by part"
          >
            <button
              type="button"
              onClick={() => setSelectedPart('all')}
              className={`atlas-press min-h-[36px] shrink-0 rounded px-2.5 py-1 font-mono text-[11px] font-bold sm:min-h-0 sm:px-2 sm:text-[10.5px] ${
                selectedPart === 'all'
                  ? 'bg-[#14243E] text-white'
                  : 'bg-[#EFF3F8] text-[#42526B] hover:bg-[#E1E8F2]'
              }`}
            >
              ALL 30
            </button>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setSelectedPart(p)}
                className={`atlas-press min-h-[36px] shrink-0 rounded px-2.5 py-1 font-mono text-[11px] font-bold sm:min-h-0 sm:px-2 sm:text-[10.5px] ${
                  selectedPart === p
                    ? 'bg-[#1D5FD6] text-white'
                    : 'bg-[#EFF3F8] text-[#42526B] hover:bg-[#E1E8F2]'
                }`}
              >
                P{p}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-6 gap-1.5 sm:grid-cols-10 xl:grid-cols-15">
          {filteredDays.map((item) => {
            const done = state.completedDays.includes(item.day);
            const isCurrent = item.day === state.activeDay;
            return (
              <button
                key={item.day}
                type="button"
                onClick={() => setActiveDay(item.day)}
                title={`Day ${item.day}: ${item.title}`}
                className={`atlas-press tabular flex h-10 items-center justify-center gap-1 rounded-[6px] font-mono text-[12px] font-bold sm:h-8 sm:rounded-[5px] sm:text-[11.5px] ${
                  isCurrent
                    ? 'bg-[#D94826] text-white'
                    : done
                      ? 'bg-[#1D5FD6] text-white hover:bg-[#174EB3]'
                      : 'border border-[#D3DCE8] bg-[#F8FAFC] text-[#42526B] hover:border-[#9EB5D6] hover:bg-[#EDF3FC]'
                }`}
              >
                <span>{String(item.day).padStart(2, '0')}</span>
                {done && !isCurrent && <Check size={10} strokeWidth={2.6} absoluteStrokeWidth />}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
