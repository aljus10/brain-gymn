import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Crosshair, Eye, EyeOff, MapPin, Plus, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useAtlas } from '../store/useAtlasStore';
import type { LociStation, MemoryPalace } from '../types/atlas';

export function MemoryPalaceView() {
  const { state, upsertPalace, deletePalace } = useAtlas();
  const [selectedPalaceId, setSelectedPalaceId] = useState(state.palaces[0]?.id || '');
  const [stationIdx, setStationIdx] = useState(0);
  const [blindRecall, setBlindRecall] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [repositionMode, setRepositionMode] = useState(false);
  const [creatingPalace, setCreatingPalace] = useState(false);

  // New palace draft
  const [newName, setNewName] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newPurpose, setNewPurpose] = useState('');

  const palace = state.palaces.find((p) => p.id === selectedPalaceId) || state.palaces[0];
  const stations = palace?.stations || [];
  const activeStation = stations[stationIdx] || stations[0];

  const handleUpdateStation = (patch: Partial<LociStation>) => {
    if (!palace || !activeStation) return;
    const updated: MemoryPalace = {
      ...palace,
      stations: palace.stations.map((s) => (s.id === activeStation.id ? { ...s, ...patch } : s)),
    };
    upsertPalace(updated);
  };

  const handleAddStation = () => {
    if (!palace) return;
    const nextOrder = palace.stations.length + 1;
    // Place around a clockwise perimeter
    const angle = ((nextOrder - 1) / Math.max(8, nextOrder)) * Math.PI * 2 - Math.PI * 0.75;
    const x = Math.round(50 + Math.cos(angle) * 36);
    const y = Math.round(50 + Math.sin(angle) * 34);
    const added: LociStation = {
      id: `st-${Date.now()}`,
      order: nextOrder,
      landmark: `Landmark ${nextOrder}`,
      topic: `Talking Point ${nextOrder}`,
      vividHook: 'Attach a bizarre, moving, colorful image right onto this physical spot.',
      x,
      y,
    };
    upsertPalace({ ...palace, stations: [...palace.stations, added] });
    setStationIdx(palace.stations.length);
  };

  const handleDeleteStation = (id: string) => {
    if (!palace || palace.stations.length <= 1) return;
    const remaining = palace.stations
      .filter((s) => s.id !== id)
      .map((s, idx) => ({ ...s, order: idx + 1 }));
    upsertPalace({ ...palace, stations: remaining });
    setStationIdx((i) => Math.max(0, Math.min(i, remaining.length - 1)));
  };

  const handleBlueprintClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!palace || !activeStation || blindRecall || !repositionMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(8, Math.min(92, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(10, Math.min(90, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
    handleUpdateStation({ x, y });
    setRepositionMode(false);
  };

  const handleCreatePalace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const fresh: MemoryPalace = {
      id: `palace-${Date.now()}`,
      name: newName.trim(),
      location: newLocation.trim() || 'Familiar Room (Clockwise)',
      purpose: newPurpose.trim() || 'Memorize key concepts along a clockwise path.',
      stations: [
        { id: `ns-${Date.now()}-1`, order: 1, landmark: 'Entry Doorway', topic: 'Point 01', vividHook: 'Place your opening anchor vividly on the door.', x: 16, y: 78 },
        { id: `ns-${Date.now()}-2`, order: 2, landmark: 'Left Corner', topic: 'Point 02', vividHook: 'Attach your second image onto the corner landmark.', x: 18, y: 26 },
        { id: `ns-${Date.now()}-3`, order: 3, landmark: 'Center Wall', topic: 'Point 03', vividHook: 'Pin your third visual hook prominently along the wall.', x: 52, y: 18 },
        { id: `ns-${Date.now()}-4`, order: 4, landmark: 'Right Window', topic: 'Point 04', vividHook: 'Animate your fourth talking point right at the window.', x: 84, y: 36 },
      ],
    };
    upsertPalace(fresh);
    setSelectedPalaceId(fresh.id);
    setStationIdx(0);
    setCreatingPalace(false);
    setNewName('');
    setNewLocation('');
    setNewPurpose('');
  };

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <header className="atlas-sheet flex flex-col gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-[21px] font-extrabold text-[#131C2B] sm:text-[26px]">
            Memory Palace Studio (Method of Loci)
          </h1>
          <p className="mt-1 text-[13px] text-[#42526B] sm:text-[14px]">
            Anchor speeches, books, and facts onto clockwise physical landmarks. Toggle Move Pin to reposition safely on phone or desktop.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={() => {
              setBlindRecall((b) => !b);
              setRevealed(false);
              setRepositionMode(false);
            }}
            className={`atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] px-3 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
              blindRecall
                ? 'bg-[#D94826] text-white'
                : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#131C2B] hover:bg-[#E7ECF4]'
            }`}
          >
            {blindRecall ? <Eye size={15} strokeWidth={2} absoluteStrokeWidth /> : <EyeOff size={15} strokeWidth={2} absoluteStrokeWidth />}
            <span>{blindRecall ? 'Exit Blind Mode' : 'Blind Recall'}</span>
          </button>

          <button
            type="button"
            onClick={() => setCreatingPalace((c) => !c)}
            className="atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] bg-[#1D5FD6] px-3 py-2 text-[13px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0 sm:px-3.5 sm:text-[13.5px]"
          >
            <Plus size={15} strokeWidth={2.2} absoluteStrokeWidth />
            New Palace
          </button>
        </div>
      </header>

      {/* Create Palace Inline Panel */}
      {creatingPalace && (
        <form onSubmit={handleCreatePalace} className="atlas-sheet grid grid-cols-1 gap-3 p-4 sm:grid-cols-3 sm:gap-3.5 sm:p-5">
          <input
            required
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Palace Name (e.g., Bedroom Speech Route)"
            className="rounded-[7px] border border-[#B9C8DC] bg-white px-3.5 py-2.5 text-[16px] sm:py-2 sm:text-[13.5px]"
          />
          <input
            value={newLocation}
            onChange={(e) => setNewLocation(e.target.value)}
            placeholder="Physical Space (e.g., Apartment Hallway)"
            className="rounded-[7px] border border-[#B9C8DC] bg-white px-3.5 py-2.5 text-[16px] sm:py-2 sm:text-[13.5px]"
          />
          <div className="flex gap-2">
            <input
              value={newPurpose}
              onChange={(e) => setNewPurpose(e.target.value)}
              placeholder="What will you store here?"
              className="flex-1 rounded-[7px] border border-[#B9C8DC] bg-white px-3.5 py-2.5 text-[16px] sm:py-2 sm:text-[13.5px]"
            />
            <button
              type="submit"
              className="atlas-press min-h-[42px] rounded-[7px] bg-[#14243E] px-4 py-2 text-[13px] font-bold text-white sm:min-h-0"
            >
              Create
            </button>
          </div>
        </form>
      )}

      {/* Palace Selector Tabs (Horizontal rail on phone) */}
      <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {state.palaces.map((p) => {
          const isSel = palace?.id === p.id;
          return (
            <div
              key={p.id}
              className={`inline-flex min-h-[42px] max-w-[88vw] shrink-0 items-center gap-1.5 rounded-[8px] border px-3 py-1.5 sm:min-h-0 sm:max-w-none ${
                isSel ? 'border-[#1D5FD6] bg-[#EBF2FF]' : 'border-[#C8D4E4] bg-white'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedPalaceId(p.id);
                  setStationIdx(0);
                  setRevealed(false);
                  setRepositionMode(false);
                }}
                className="flex min-w-0 items-center gap-2 text-[13px] font-bold text-[#131C2B] sm:text-[13.5px]"
              >
                <MapPin size={14} strokeWidth={2} absoluteStrokeWidth className={`shrink-0 ${isSel ? 'text-[#1D5FD6]' : 'text-[#52637A]'}`} />
                <span className="truncate">{p.name}</span>
                <span className="tabular shrink-0 font-mono text-[11px] text-[#52637A]">({p.stations.length})</span>
              </button>
              {state.palaces.length > 1 && (
                <button
                  type="button"
                  aria-label={`Delete ${p.name}`}
                  onClick={() => {
                    deletePalace(p.id);
                    setSelectedPalaceId(state.palaces.find((x) => x.id !== p.id)?.id || '');
                  }}
                  className="ml-1 flex h-7 w-7 items-center justify-center rounded text-[#64748B] hover:text-[#D94826]"
                >
                  <Trash2 size={13} strokeWidth={1.8} absoluteStrokeWidth />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Main Blueprint + Station Inspector */}
      {palace && activeStation && (
        <div className="grid grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-[1.25fr_1fr]">
          {/* Interactive Blueprint Floorplan */}
          <section className="atlas-blueprint blueprint-grid flex flex-col justify-between p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <h2 className="text-[17px] font-bold text-white sm:text-[18px]">{palace.location}</h2>
                <p className="text-[12px] text-[#A9C2E6] sm:text-[12.5px]">
                  {blindRecall
                    ? 'Blind Recall active — visualize the hook at each highlighted locus before revealing.'
                    : repositionMode
                      ? `Tap anywhere on the floorplan to place Locus ${String(activeStation.order).padStart(2, '0')}.`
                      : 'Tap any pin to inspect, or enable Move Pin to reposition on the floorplan.'}
                </p>
              </div>
              {!blindRecall && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    aria-pressed={repositionMode}
                    onClick={() => setRepositionMode((m) => !m)}
                    className={`atlas-press inline-flex min-h-[38px] items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-[12px] font-bold sm:min-h-0 ${
                      repositionMode
                        ? 'bg-[#D94826] text-white'
                        : 'border border-[#345894] bg-[#172B4D] text-[#E4ECF7] hover:bg-[#223E6E]'
                    }`}
                  >
                    <Crosshair size={13} strokeWidth={2.2} absoluteStrokeWidth />
                    {repositionMode ? 'Tap Floor...' : 'Move Pin'}
                  </button>
                  <button
                    type="button"
                    onClick={handleAddStation}
                    className="atlas-press inline-flex min-h-[38px] items-center gap-1 rounded-[6px] border border-[#345894] bg-[#172B4D] px-3 py-1.5 text-[12px] font-bold text-[#E4ECF7] hover:bg-[#223E6E] sm:min-h-0"
                  >
                    <Plus size={13} strokeWidth={2.2} absoluteStrokeWidth />
                    Add Station
                  </button>
                </div>
              )}
            </div>

            {/* Interactive SVG + Pin Coordinate Floorplan */}
            <div
              onClick={handleBlueprintClick}
              className={`relative mt-3.5 h-[260px] w-full overflow-hidden rounded-[9px] border bg-[#0B172C] sm:mt-4 sm:h-[380px] ${
                repositionMode ? 'cursor-crosshair border-[#D94826]' : 'border-[#2F5185]'
              }`}
            >
              {/* Architectural room boundary frame & clockwise path lines */}
              <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <rect x="4" y="5" width="92" height="90" fill="none" stroke="#264576" strokeWidth="0.6" />
                {stations.map((st, idx) => {
                  const next = stations[idx + 1];
                  if (!next) return null;
                  const isActiveSegment = idx === stationIdx || idx + 1 === stationIdx;
                  return (
                    <line
                      key={`line-${st.id}`}
                      x1={st.x}
                      y1={st.y}
                      x2={next.x}
                      y2={next.y}
                      stroke={isActiveSegment ? '#D94826' : '#3B65A8'}
                      strokeWidth={isActiveSegment ? '0.9' : '0.5'}
                      strokeDasharray={isActiveSegment ? 'none' : '1.8 1.4'}
                    />
                  );
                })}
              </svg>

              {/* Station Coordinate Pins: compact numbered 44x44 targets on < sm, full labels on sm+ */}
              {stations.map((st, idx) => {
                const isCur = idx === stationIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    aria-label={`Locus ${st.order}: ${st.landmark}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setStationIdx(idx);
                      setRevealed(false);
                    }}
                    style={{ left: `${st.x}%`, top: `${st.y}%` }}
                    className={`atlas-press absolute flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:min-h-0 sm:min-w-0 ${
                      isCur ? 'z-20' : 'z-10'
                    }`}
                  >
                    <span
                      className={`tabular rounded-[7px] border px-2 py-1 font-mono text-[11px] font-extrabold sm:px-2.5 sm:py-1.5 ${
                        isCur
                          ? 'border-white bg-[#D94826] text-white'
                          : 'border-[#4E79BC] bg-[#152B4F] text-[#DCE9FF] hover:border-[#95BDFB] hover:bg-[#1D3B6B]'
                      }`}
                    >
                      <span>{String(st.order).padStart(2, '0')}</span>
                      <span className="hidden sm:inline"> · {st.landmark}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Landmark Readout Strip for compact mobile pins */}
            <div className="mt-2.5 flex items-center justify-between gap-2 rounded-[7px] border border-[#264373] bg-[#0D1B33] px-3 py-2 sm:hidden">
              <div className="min-w-0 truncate text-[13px] font-bold text-white">
                <span className="tabular mr-1.5 font-mono text-[11.5px] text-[#FF9B80]">
                  {String(activeStation.order).padStart(2, '0')}
                </span>
                {activeStation.landmark}
              </div>
              <span className="tabular shrink-0 font-mono text-[10.5px] text-[#95BDFB]">
                X:{activeStation.x} Y:{activeStation.y}
              </span>
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-2 sm:mt-4">
              <button
                type="button"
                disabled={stationIdx === 0}
                onClick={() => {
                  setStationIdx((i) => Math.max(0, i - 1));
                  setRevealed(false);
                }}
                className="atlas-press inline-flex min-h-[42px] items-center gap-1.5 rounded-[7px] border border-[#345894] bg-[#172B4D] px-3 py-2 text-[13px] font-semibold text-white disabled:opacity-40 sm:min-h-0 sm:px-3.5"
              >
                <ArrowLeft size={14} strokeWidth={2} absoluteStrokeWidth />
                Prev
              </button>
              <span className="tabular font-mono text-[11.5px] font-bold text-[#95BDFB] sm:text-[12px]">
                {String(activeStation.order).padStart(2, '0')} / {String(stations.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                disabled={stationIdx === stations.length - 1}
                onClick={() => {
                  setStationIdx((i) => Math.min(stations.length - 1, i + 1));
                  setRevealed(false);
                }}
                className="atlas-press inline-flex min-h-[42px] items-center gap-1.5 rounded-[7px] bg-[#1D5FD6] px-3.5 py-2 text-[13px] font-bold text-white hover:bg-[#174EB3] disabled:opacity-40 sm:min-h-0 sm:px-4"
              >
                Next<span className="hidden sm:inline"> Clockwise</span>
                <ArrowRight size={14} strokeWidth={2} absoluteStrokeWidth />
              </button>
            </div>
          </section>

          {/* Right: Active Station Editor or Blind Recall Card */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.section
              key={`${palace.id}-${activeStation.id}-${blindRecall}`}
              initial={{ opacity: 0, transform: 'translateY(8px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              exit={{ opacity: 0, transform: 'translateY(-8px)' }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="atlas-sheet flex flex-col justify-between p-4 sm:p-6"
            >
              {blindRecall ? (
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="inline-block rounded bg-[#D94826] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                      BLIND WALKTHROUGH · LOCUS {String(activeStation.order).padStart(2, '0')}
                    </div>
                    <h2 className="mt-3.5 text-[21px] font-extrabold text-[#131C2B] sm:mt-4 sm:text-[24px]">
                      You arrive at: {activeStation.landmark}
                    </h2>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#42526B] sm:text-[14.5px]">
                      Close your eyes for three seconds and look directly at <strong>{activeStation.landmark}</strong>. What talking point and absurd visual scene did you place here?
                    </p>

                    {revealed ? (
                      <div className="mt-4 rounded-[9px] border border-[#1D5FD6] bg-[#EBF2FF] p-4 sm:mt-5 sm:p-5">
                        <div className="font-display text-[18px] font-extrabold text-[#131C2B] sm:text-[19px]">
                          {activeStation.topic}
                        </div>
                        <p className="mt-2 text-[14px] leading-relaxed text-[#1E3354] sm:text-[14.5px]">
                          {activeStation.vividHook}
                        </p>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setRevealed(true)}
                        className="atlas-press mt-5 min-h-[48px] w-full rounded-[8px] bg-[#14243E] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1E355C] sm:mt-6"
                      >
                        Reveal Anchored Topic &amp; Scene
                      </button>
                    )}
                  </div>

                  <div className="mt-5 border-t border-[#E2EAF3] pt-3.5 text-[13px] text-[#52637A] sm:mt-6 sm:pt-4">
                    Tip: speak your talking point out loud before advancing to train effortless recall.
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[20px]">
                      Locus {String(activeStation.order).padStart(2, '0')} Anchor Editor
                    </h2>
                    {stations.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteStation(activeStation.id)}
                        className="atlas-press inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[#E2C2BA] bg-[#FDF0EC] px-2.5 py-1 text-[12px] font-semibold text-[#B83A1C] sm:min-h-0"
                      >
                        <Trash2 size={12} strokeWidth={2} absoluteStrokeWidth />
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="mt-3.5 space-y-3.5 sm:mt-4 sm:space-y-4">
                    <div>
                      <label htmlFor="loci-landmark" className="block text-[13px] font-semibold text-[#131C2B]">
                        Physical Landmark (What sits here in real life?)
                      </label>
                      <input
                        id="loci-landmark"
                        type="text"
                        value={activeStation.landmark}
                        onChange={(e) => handleUpdateStation({ landmark: e.target.value })}
                        className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2 text-[16px] text-[#131C2B] sm:text-[14px]"
                      />
                    </div>

                    <div>
                      <label htmlFor="loci-topic" className="block text-[13px] font-semibold text-[#131C2B]">
                        Keyword / Talking Point to Remember
                      </label>
                      <input
                        id="loci-topic"
                        type="text"
                        value={activeStation.topic}
                        onChange={(e) => handleUpdateStation({ topic: e.target.value })}
                        className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2 text-[16px] font-semibold text-[#131C2B] sm:text-[14px]"
                      />
                    </div>

                    <div>
                      <label htmlFor="loci-hook" className="block text-[13px] font-semibold text-[#131C2B]">
                        Vivid Absurd Visual Scene (Information + Emotion + Action)
                      </label>
                      <textarea
                        id="loci-hook"
                        rows={4}
                        value={activeStation.vividHook}
                        onChange={(e) => handleUpdateStation({ vividHook: e.target.value })}
                        className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2.5 text-[16px] leading-relaxed text-[#131C2B] sm:text-[14px]"
                      />
                    </div>

                    <div className="tabular font-mono text-[11.5px] text-[#52637A]">
                      BLUEPRINT COORDINATES: X={activeStation.x}% · Y={activeStation.y}% (auto-saved)
                    </div>
                  </div>
                </div>
              )}
            </motion.section>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
