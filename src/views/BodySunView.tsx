import { useState } from 'react';
import { Eye, EyeOff, RefreshCw, Sun, UserCheck } from 'lucide-react';
import { BODY_FOLDER_STATIONS, SUN_LIST_PEGS } from '../data/frameworks';
import { useAtlas } from '../store/useAtlasStore';

export function BodySunView() {
  const { state, setBodyBinding, setSunBinding } = useAtlas();
  const [tab, setTab] = useState<'body' | 'sun'>('body');
  const [activeBodyOrder, setActiveBodyOrder] = useState<number>(1);
  const [activeSunNum, setActiveSunNum] = useState<number>(1);
  const [quizMode, setQuizMode] = useState(false);
  const [revealedQuiz, setRevealedQuiz] = useState(false);

  const selectedBody = BODY_FOLDER_STATIONS.find((s) => s.order === activeBodyOrder) || BODY_FOLDER_STATIONS[0];
  const selectedSun = SUN_LIST_PEGS.find((p) => p.number === activeSunNum) || SUN_LIST_PEGS[0];

  const rollRandom = () => {
    const next = 1 + Math.floor(Math.random() * 10);
    if (tab === 'body') setActiveBodyOrder(next);
    else setActiveSunNum(next);
    setRevealedQuiz(false);
  };

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <header className="atlas-sheet flex flex-col gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-[21px] font-extrabold text-[#131C2B] sm:text-[26px]">
            Body Folders &amp; Sun List Peg Systems
          </h1>
          <p className="mt-1 text-[13px] text-[#42526B] sm:text-[14px]">
            Two instant 10-slot mental filing cabinets from Superbrain Part I — preloaded with Top 10 Brain Foods and 10 Keys.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <button
            type="button"
            onClick={() => {
              setTab('body');
              setRevealedQuiz(false);
            }}
            className={`atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] px-3 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
              tab === 'body' ? 'bg-[#1D5FD6] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
            }`}
          >
            <UserCheck size={15} strokeWidth={2} absoluteStrokeWidth />
            Body (1–10)
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('sun');
              setRevealedQuiz(false);
            }}
            className={`atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] px-3 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
              tab === 'sun' ? 'bg-[#1D5FD6] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
            }`}
          >
            <Sun size={15} strokeWidth={2} absoluteStrokeWidth />
            Sun Pegs (1–10)
          </button>
          <button
            type="button"
            onClick={() => {
              setQuizMode((q) => !q);
              setRevealedQuiz(false);
            }}
            className={`atlas-press col-span-2 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] px-3.5 py-2 text-[13px] font-bold sm:col-span-1 sm:min-h-0 sm:text-[13.5px] ${
              quizMode ? 'bg-[#D94826] text-white' : 'border border-[#C8D4E4] bg-white text-[#131C2B]'
            }`}
          >
            {quizMode ? <Eye size={14} strokeWidth={2} absoluteStrokeWidth /> : <EyeOff size={14} strokeWidth={2} absoluteStrokeWidth />}
            {quizMode ? 'Exit Recall Quiz' : 'Random Recall Quiz'}
          </button>
        </div>
      </header>

      {tab === 'body' ? (
        <div className="grid grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-[360px_1fr]">
          {/* Geometric Blueprint Coordinate Figure */}
          <section className="atlas-blueprint blueprint-grid flex flex-col items-center justify-between p-4 sm:p-6">
            <div className="w-full">
              <h2 className="text-[17px] font-bold text-white sm:text-[18px]">10 Physical Body Coordinates</h2>
              <p className="mt-1 text-[12px] text-[#A9C2E6] sm:text-[12.5px]">Tap any station beacon from crown down to seat.</p>
            </div>

            <svg
              viewBox="0 0 220 310"
              className="my-3 h-[250px] w-[180px] sm:my-4 sm:h-[310px] sm:w-[220px]"
              role="img"
              aria-label="Geometric diagram of 10 Body Folder stations"
            >
              {/* Clean geometric schematic silhouette (architectural geometry) */}
              <circle cx="110" cy="54" r="24" fill="none" stroke="#4D77B8" strokeWidth="2" />
              <line x1="110" y1="78" x2="110" y2="114" stroke="#4D77B8" strokeWidth="2" />
              <rect x="64" y="114" width="92" height="106" rx="14" fill="none" stroke="#4D77B8" strokeWidth="2" />
              <line x1="64" y1="126" x2="40" y2="216" stroke="#4D77B8" strokeWidth="2" />
              <line x1="156" y1="126" x2="180" y2="216" stroke="#4D77B8" strokeWidth="2" />
              <line x1="88" y1="220" x2="88" y2="294" stroke="#4D77B8" strokeWidth="2" />
              <line x1="132" y1="220" x2="132" y2="294" stroke="#4D77B8" strokeWidth="2" />

              {BODY_FOLDER_STATIONS.map((st) => {
                const isActive = st.order === activeBodyOrder;
                const selectStation = () => {
                  setActiveBodyOrder(st.order);
                  setRevealedQuiz(false);
                };
                return (
                  <g
                    key={st.order}
                    role="button"
                    tabIndex={0}
                    aria-label={`Station ${st.order}: ${st.part}`}
                    onClick={selectStation}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        selectStation();
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {/* Invisible generous thumb hit area */}
                    <circle cx={st.svgX} cy={st.svgY} r={22} fill="transparent" />
                    <circle
                      cx={st.svgX}
                      cy={st.svgY}
                      r={isActive ? 13 : 10.5}
                      fill={isActive ? '#D94826' : '#1D5FD6'}
                      stroke="#FFFFFF"
                      strokeWidth={isActive ? 2.5 : 1.2}
                    />
                    <text
                      x={st.svgX}
                      y={st.svgY + 4}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                      className="pointer-events-none select-none"
                    >
                      {st.order}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="w-full rounded-[8px] border border-[#2C4B7E] bg-[#0D1A30] p-3.5 text-[12.5px] text-[#CBD8ED]">
              <span className="font-mono font-bold text-[#FF9B80]">
                STATION {String(selectedBody.order).padStart(2, '0')} · {selectedBody.part.toUpperCase()}
              </span>
              <p className="mt-1">{selectedBody.anchorCue}</p>
            </div>
          </section>

          {/* Right: 10 Stations List & Editor or Quiz */}
          <section className="atlas-sheet p-4 sm:p-6">
            {quizMode ? (
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-[#D94826] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                      BODY FOLDER RECALL QUIZ
                    </span>
                    <button
                      type="button"
                      onClick={rollRandom}
                      className="atlas-press inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#C8D4E4] bg-[#F3F5F8] px-3 py-1.5 text-[12.5px] font-semibold text-[#131C2B] sm:min-h-0"
                    >
                      <RefreshCw size={13} strokeWidth={2} absoluteStrokeWidth />
                      Random Station
                    </button>
                  </div>

                  <h2 className="mt-4 text-[23px] font-extrabold text-[#131C2B] sm:mt-5 sm:text-[28px]">
                    Station #{selectedBody.order}: {selectedBody.part}
                  </h2>
                  <p className="mt-2 text-[14.5px] text-[#42526B] sm:text-[15px]">
                    Touch or picture your <strong>{selectedBody.part}</strong> right now. What item is vividly attached there?
                  </p>

                  {revealedQuiz ? (
                    <div className="mt-4 rounded-[9px] border border-[#1D5FD6] bg-[#EBF2FF] p-4 text-[16px] font-bold text-[#131C2B] sm:mt-5 sm:p-5 sm:text-[17px]">
                      {state.bodyFolderBindings[selectedBody.order]}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealedQuiz(true)}
                      className="atlas-press mt-5 min-h-[46px] w-full rounded-[8px] bg-[#14243E] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#1E355C] sm:mt-6 sm:w-auto"
                    >
                      Reveal Bound Item
                    </button>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E2EAF3] pt-4 sm:mt-6 sm:gap-2">
                  {BODY_FOLDER_STATIONS.map((s) => (
                    <button
                      key={s.order}
                      type="button"
                      onClick={() => {
                        setActiveBodyOrder(s.order);
                        setRevealedQuiz(false);
                      }}
                      className={`atlas-press tabular min-h-[38px] rounded-md px-3 py-1.5 font-mono text-[12px] font-bold sm:min-h-0 ${
                        s.order === activeBodyOrder ? 'bg-[#D94826] text-white' : 'bg-[#EFF3F8] text-[#42526B]'
                      }`}
                    >
                      {String(s.order).padStart(2, '0')} {s.part}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[19px]">Bind Any 10-Item List to Your Body</h2>
                <p className="mt-1 text-[13px] text-[#52637A] sm:text-[13.5px]">
                  Preloaded with Jim Kwik’s Top 10 Brain Foods. Edit any slot to reuse your Body Folders for groceries, study points, or daily priorities.
                </p>

                <div className="mt-4 space-y-2.5">
                  {BODY_FOLDER_STATIONS.map((st) => {
                    const isSel = st.order === activeBodyOrder;
                    return (
                      <div
                        key={st.order}
                        onClick={() => setActiveBodyOrder(st.order)}
                        className={`grid grid-cols-1 items-center gap-2 rounded-[8px] border p-2.5 sm:grid-cols-[185px_1fr] ${
                          isSel ? 'border-[#1D5FD6] bg-[#EBF2FF]' : 'border-[#DCE4F0] bg-[#F8FAFC]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`tabular flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] font-mono text-[11px] font-bold text-white ${
                              isSel ? 'bg-[#D94826]' : 'bg-[#14243E]'
                            }`}
                          >
                            {String(st.order).padStart(2, '0')}
                          </span>
                          <span className="text-[13.5px] font-bold text-[#131C2B]">{st.part}</span>
                        </div>
                        <input
                          type="text"
                          value={state.bodyFolderBindings[st.order] || ''}
                          onChange={(e) => setBodyBinding(st.order, e.target.value)}
                          className="w-full rounded-[6px] border border-[#C8D4E4] bg-white px-3 py-2 text-[16px] text-[#131C2B] sm:py-1.5 sm:text-[13.5px]"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        </div>
      ) : (
        /* SUN LIST 1-10 PEGS */
        <section className="atlas-sheet p-4 sm:p-6">
          {quizMode ? (
            <div className="mx-auto max-w-2xl py-2 sm:py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-[#D94826] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                  SUN LIST PEG RECALL
                </span>
                <button
                  type="button"
                  onClick={rollRandom}
                  className="atlas-press inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#C8D4E4] bg-[#F3F5F8] px-3 py-1.5 text-[12.5px] font-semibold text-[#131C2B] sm:min-h-0"
                >
                  <RefreshCw size={13} strokeWidth={2} absoluteStrokeWidth />
                  Random Peg
                </button>
              </div>
              <h2 className="mt-4 text-[23px] font-extrabold text-[#131C2B] sm:mt-5 sm:text-[28px]">
                Peg #{selectedSun.number}: {selectedSun.peg}
              </h2>
              <p className="mt-1 text-[14px] text-[#42526B] sm:text-[14.5px]">
                {selectedSun.reason} — {selectedSun.visualCue}
              </p>

              {revealedQuiz ? (
                <div className="mt-4 rounded-[9px] border border-[#1D5FD6] bg-[#EBF2FF] p-4 text-[16px] font-bold text-[#131C2B] sm:mt-5 sm:p-5 sm:text-[17px]">
                  {state.sunListBindings[selectedSun.number]}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setRevealedQuiz(true)}
                  className="atlas-press mt-5 min-h-[46px] w-full rounded-[8px] bg-[#14243E] px-6 py-3 text-[14px] font-bold text-white sm:mt-6 sm:w-auto"
                >
                  Reveal Pegged Item
                </button>
              )}
            </div>
          ) : (
            <div>
              <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[19px]">The Sun List (1–10 Visual Pegs)</h2>
              <p className="mt-1 text-[13px] text-[#52637A] sm:text-[13.5px]">
                Preloaded with the 10 Keys to a Superbrain. Swap any slot to instantly memorize any ordered 10-point list with random access!
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {SUN_LIST_PEGS.map((peg) => (
                  <div key={peg.number} className="rounded-[9px] border border-[#DCE4F0] bg-[#F8FAFC] p-3.5 sm:p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="tabular flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#D94826] font-mono text-[12px] font-bold text-white">
                          {String(peg.number).padStart(2, '0')}
                        </span>
                        <span className="font-display text-[15.5px] font-extrabold text-[#131C2B] sm:text-[16px]">
                          {peg.peg}
                        </span>
                      </div>
                      <span className="text-[12px] font-medium text-[#52637A]">{peg.reason}</span>
                    </div>
                    <p className="mt-1.5 text-[12px] text-[#52637A]">{peg.visualCue}</p>
                    <input
                      type="text"
                      value={state.sunListBindings[peg.number] || ''}
                      onChange={(e) => setSunBinding(peg.number, e.target.value)}
                      className="mt-2.5 w-full rounded-[6px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] font-medium text-[#131C2B] sm:py-1.5 sm:text-[13.5px]"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
