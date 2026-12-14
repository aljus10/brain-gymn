import React, { useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Eye, Plus, RefreshCw } from 'lucide-react';
import { useAtlas } from '../store/useAtlasStore';
import type { PersonProfile } from '../types/atlas';

const BE_SUAVE_STEPS = [
  { letter: 'B', word: 'Believe', cue: 'Drop the ANT "I am bad with names"—commit to remembering.' },
  { letter: 'E', word: 'Exercise', cue: 'Treat name recall as a daily rep.' },
  { letter: 'S', word: 'Say', cue: 'Repeat their name immediately aloud upon introduction.' },
  { letter: 'U', word: 'Use', cue: 'Weave their name naturally 2–3 times during conversation.' },
  { letter: 'A', word: 'Ask', cue: 'Ask about spelling, meaning, or origin to deepen focus.' },
  { letter: 'V', word: 'Visualize', cue: 'Turn their name into a vivid concrete object on a facial feature.' },
  { letter: 'E', word: 'End', cue: 'Say goodbye using their name one final time.' },
];

function PortraitMonogram({ person }: { person: PersonProfile }) {
  const initials = person.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-[10px] border border-white/20 font-display text-[20px] font-extrabold text-white sm:h-16 sm:w-16 sm:text-[22px]"
      style={{ backgroundColor: person.avatarSeed.shirt }}
      aria-hidden="true"
    >
      <span>{initials}</span>
      <span
        className="absolute right-1.5 bottom-1.5 h-3 w-3 rounded-full border border-white"
        style={{ backgroundColor: person.avatarSeed.accent }}
      />
    </div>
  );
}

export function NamesFacesView() {
  const { state, addPerson, togglePersonMastered } = useAtlas();
  const [mode, setMode] = useState<'study' | 'quiz' | 'add'>('study');
  const [activeId, setActiveId] = useState<string>(state.people[0]?.id || '');
  const [checkedSuave, setCheckedSuave] = useState<string[]>([]);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizGuess, setQuizGuess] = useState('');
  const [quizResult, setQuizResult] = useState<'idle' | 'ok' | 'miss'>('idle');
  const [quizScore, setQuizScore] = useState(0);
  const [showQuizHook, setShowQuizHook] = useState(false);

  // Add person form
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [context, setContext] = useState('');
  const [feature, setFeature] = useState('');
  const [hook, setHook] = useState('');

  const selectedPerson = state.people.find((p) => p.id === activeId) || state.people[0];
  const quizPerson = state.people[quizIdx % state.people.length];

  const handleQuizCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quizGuess.trim() || !quizPerson) return;
    const guess = quizGuess.trim().toLowerCase();
    const first = quizPerson.name.split(' ')[0].toLowerCase();
    const full = quizPerson.name.toLowerCase();
    if (guess === full || guess === first) {
      setQuizResult('ok');
      setQuizScore((s) => s + 1);
      if (!quizPerson.mastered) togglePersonMastered(quizPerson.id);
    } else {
      setQuizResult('miss');
    }
  };

  const handleAddPerson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const palette = ['#1D5FD6', '#147A50', '#7B3E65', '#A44A2A', '#0E7C86', '#2649B2'];
    const accents = ['#D94826', '#F2B705', '#4E9AF1', '#7BE0B5'];
    const p: PersonProfile = {
      id: `person-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || 'New Contact',
      context: context.trim() || 'Met recently',
      distinctFeature: feature.trim() || 'Primary visual feature',
      visualHook: hook.trim() || `Visualize a vivid movie prop for ${name.trim()} linked right onto their face.`,
      avatarSeed: {
        skin: '#E8B896',
        hair: '#1E293B',
        shirt: palette[state.people.length % palette.length],
        accent: accents[state.people.length % accents.length],
      },
    };
    addPerson(p);
    setActiveId(p.id);
    setMode('study');
    setName('');
    setRole('');
    setContext('');
    setFeature('');
    setHook('');
  };

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <header className="atlas-sheet flex flex-col gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-[21px] font-extrabold text-[#131C2B] sm:text-[26px]">
            Names &amp; Faces Gym (B.E. S.U.A.V.E.)
          </h1>
          <p className="mt-1 text-[13px] text-[#42526B] sm:text-[14px]">
            Beat the Baker/baker Paradox by attaching concrete visual hooks directly onto distinct facial features.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
          <button
            type="button"
            onClick={() => setMode('study')}
            className={`atlas-press min-h-[42px] rounded-[8px] px-2.5 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
              mode === 'study' ? 'bg-[#1D5FD6] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
            }`}
          >
            Roster ({state.people.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('quiz');
              setQuizIdx(0);
              setQuizGuess('');
              setQuizResult('idle');
              setQuizScore(0);
              setShowQuizHook(false);
            }}
            className={`atlas-press min-h-[42px] rounded-[8px] px-2.5 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
              mode === 'quiz' ? 'bg-[#D94826] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
            }`}
          >
            Recall Quiz
          </button>
          <button
            type="button"
            onClick={() => setMode('add')}
            className={`atlas-press inline-flex min-h-[42px] items-center justify-center gap-1 rounded-[8px] px-2.5 py-2 text-[13px] font-bold sm:min-h-0 sm:gap-1.5 sm:px-3.5 sm:text-[13.5px] ${
              mode === 'add' ? 'bg-[#14243E] text-white' : 'border border-[#C8D4E4] bg-white text-[#131C2B]'
            }`}
          >
            <Plus size={14} strokeWidth={2.2} absoluteStrokeWidth />
            Add
          </button>
        </div>
      </header>

      {mode === 'study' && selectedPerson && (
        <div className="grid grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-[320px_1fr]">
          {/* Horizontal pill strip on phone/tablet so the Person Card sits right at the top */}
          <aside className="atlas-sheet p-3.5 sm:p-4">
            <h2 className="px-1 text-[14.5px] font-bold text-[#131C2B] sm:text-[15px]">People Roster</h2>
            <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-0.5 xl:mt-3 xl:block xl:space-y-2 xl:overflow-visible xl:pb-0">
              {state.people.map((person) => {
                const isSel = person.id === selectedPerson.id;
                return (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() => {
                      setActiveId(person.id);
                      setCheckedSuave([]);
                    }}
                    className={`atlas-press flex min-w-[175px] shrink-0 items-center justify-between gap-2.5 rounded-[8px] border p-3 text-left xl:w-full xl:min-w-0 ${
                      isSel ? 'border-[#1D5FD6] bg-[#EBF2FF]' : 'border-[#DCE4F0] bg-[#F8FAFC] hover:border-[#9EB5D6]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="truncate text-[14px] font-bold text-[#131C2B] sm:text-[14.5px]">{person.name}</div>
                      <div className="truncate text-[12px] text-[#52637A]">{person.role}</div>
                    </div>
                    {person.mastered && (
                      <CheckCircle2 size={16} strokeWidth={2.2} absoluteStrokeWidth className="shrink-0 text-[#147A50]" />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="atlas-blueprint p-4 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-4">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <PortraitMonogram person={selectedPerson} />
                <div className="min-w-0">
                  <h2 className="text-[21px] font-extrabold text-white sm:text-[24px]">{selectedPerson.name}</h2>
                  <div className="mt-0.5 text-[13px] text-[#A9C2E6] sm:text-[14px]">
                    {selectedPerson.role} · {selectedPerson.context}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => togglePersonMastered(selectedPerson.id)}
                className={`atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[7px] px-3.5 py-2 text-[13px] font-bold sm:min-h-0 ${
                  selectedPerson.mastered
                    ? 'bg-[#147A50] text-white'
                    : 'border border-[#345894] bg-[#172B4D] text-[#E4ECF7]'
                }`}
              >
                <CheckCircle2 size={14} strokeWidth={2} absoluteStrokeWidth />
                {selectedPerson.mastered ? 'Name Locked In' : 'Mark Locked In'}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 sm:gap-4 md:grid-cols-2">
              <div className="rounded-[9px] border border-[#2C4B7E] bg-[#0D1A30] p-3.5 sm:p-4">
                <div className="font-mono text-[11px] font-bold text-[#FF9B80]">
                  ANCHOR FEATURE (OBSERVATION)
                </div>
                <div className="mt-1.5 text-[15.5px] font-bold text-white sm:text-[16px]">
                  {selectedPerson.distinctFeature}
                </div>
              </div>
              <div className="rounded-[9px] border border-[#2C4B7E] bg-[#0D1A30] p-3.5 sm:p-4">
                <div className="font-mono text-[11px] font-bold text-[#95BDFB]">
                  BAKER/BAKER VISUAL HOOK
                </div>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#EEF4FD]">{selectedPerson.visualHook}</p>
              </div>
            </div>

            {/* Interactive B.E. S.U.A.V.E. Walkthrough Checklist */}
            <div className="mt-4 sm:mt-5">
              <div className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#A9C2E6] sm:text-[11.5px]">
                WALK THROUGH B.E. S.U.A.V.E. FOR {selectedPerson.name.toUpperCase()}
              </div>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BE_SUAVE_STEPS.map((step, idx) => {
                  const key = `${step.letter}-${idx}`;
                  const done = checkedSuave.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        setCheckedSuave((prev) => (prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key]))
                      }
                      aria-pressed={done}
                      className={`atlas-press flex min-h-[54px] items-start gap-3 rounded-[8px] border p-3 text-left ${
                        done
                          ? 'border-[#147A50] bg-[#147A50]/22 text-white'
                          : 'border-[#2B4A7E] bg-[#152847] text-[#D2E3FA] hover:border-[#5D87C7]'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded font-mono text-[12px] font-extrabold ${
                          done ? 'bg-[#147A50] text-white' : 'bg-[#D94826] text-white'
                        }`}
                      >
                        {done ? <Check size={13} strokeWidth={2.5} absoluteStrokeWidth /> : step.letter}
                      </span>
                      <div className="text-[12.5px]">
                        <div className="font-bold text-white">{step.word}</div>
                        <div className="mt-0.5 text-[#B4CCF0]">{step.cue}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      )}

      {mode === 'quiz' && quizPerson && (
        <section className="atlas-sheet mx-auto max-w-2xl p-4 sm:p-8">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[20px]">
              Room Recall ({(quizIdx % state.people.length) + 1} / {state.people.length})
            </h2>
            <span className="tabular font-mono text-[14px] font-bold text-[#1D5FD6]">
              SCORE: {quizScore}
            </span>
          </div>

          <div className="mt-4 rounded-[10px] border border-[#C8D4E4] bg-[#F8FAFC] p-4 sm:mt-5 sm:p-6">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[10px] font-mono text-[20px] font-extrabold text-white sm:h-16 sm:w-16 sm:text-[22px]"
                style={{ backgroundColor: quizPerson.avatarSeed.shirt }}
              >
                ?
              </div>
              <div className="min-w-0">
                <div className="text-[16px] font-bold text-[#131C2B] sm:text-[17px]">{quizPerson.role}</div>
                <div className="text-[13px] text-[#52637A] sm:text-[13.5px]">{quizPerson.context}</div>
                <div className="mt-1 text-[13px] font-semibold text-[#D94826] sm:text-[13.5px]">
                  Distinct Feature: {quizPerson.distinctFeature}
                </div>
              </div>
            </div>

            {showQuizHook && (
              <div className="mt-4 rounded-[8px] border border-[#BFD3F5] bg-[#EBF2FF] p-3.5 text-[13.5px] text-[#131C2B]">
                <strong>Visual Hook Hint:</strong> {quizPerson.visualHook}
              </div>
            )}

            <form onSubmit={handleQuizCheck} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <input
                type="text"
                autoComplete="off"
                value={quizGuess}
                onChange={(e) => setQuizGuess(e.target.value)}
                placeholder="Type their first or full name..."
                className="flex-1 rounded-[8px] border border-[#B9C8DC] bg-white px-4 py-2.5 text-[16px] sm:text-[15px]"
              />
              <div className="grid grid-cols-2 gap-2 sm:flex">
                <button
                  type="submit"
                  className="atlas-press min-h-[44px] rounded-[8px] bg-[#1D5FD6] px-5 py-2.5 text-[14px] font-bold text-white sm:min-h-0"
                >
                  Verify
                </button>
                <button
                  type="button"
                  onClick={() => setShowQuizHook((h) => !h)}
                  className="atlas-press inline-flex min-h-[44px] items-center justify-center gap-1 rounded-[8px] border border-[#C8D4E4] bg-white px-3.5 py-2.5 text-[13.5px] font-semibold text-[#42526B] sm:min-h-0 sm:text-[13px]"
                >
                  <Eye size={14} strokeWidth={2} absoluteStrokeWidth />
                  Hook
                </button>
              </div>
            </form>

            {quizResult !== 'idle' && (
              <div
                className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[8px] px-4 py-3 text-[14px] font-semibold ${
                  quizResult === 'ok' ? 'bg-[#E8F6EF] text-[#116442]' : 'bg-[#FDF0EC] text-[#A83217]'
                }`}
              >
                <span>
                  {quizResult === 'ok'
                    ? `Spot on! ${quizPerson.name}`
                    : `It’s ${quizPerson.name}. Re-lock the visual hook onto their ${quizPerson.distinctFeature.toLowerCase()}.`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setQuizIdx((i) => i + 1);
                    setQuizGuess('');
                    setQuizResult('idle');
                    setShowQuizHook(false);
                  }}
                  className="atlas-press inline-flex min-h-[40px] items-center gap-1 rounded-md bg-[#14243E] px-3.5 py-1.5 text-[13px] font-bold text-white sm:min-h-0"
                >
                  Next
                  <ArrowRight size={13} strokeWidth={2} absoluteStrokeWidth />
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {mode === 'add' && (
        <form onSubmit={handleAddPerson} className="atlas-sheet mx-auto max-w-2xl space-y-4 p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[20px]">Lock In a Real Person You Met</h2>
            <button
              type="button"
              onClick={() => setMode('study')}
              className="min-h-[36px] px-2 text-[13px] font-semibold text-[#52637A] hover:text-[#131C2B]"
            >
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name (e.g., Jordan Vance)"
              className="rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2.5 text-[16px] sm:py-2 sm:text-[14px]"
            />
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Role / Profession"
              className="rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2.5 text-[16px] sm:py-2 sm:text-[14px]"
            />
            <input
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Where you met (e.g., Design meetup)"
              className="rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2.5 text-[16px] sm:py-2 sm:text-[14px]"
            />
            <input
              value={feature}
              onChange={(e) => setFeature(e.target.value)}
              placeholder="Distinct facial feature (e.g., Bright smile, glasses)"
              className="rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2.5 text-[16px] sm:py-2 sm:text-[14px]"
            />
          </div>
          <textarea
            rows={3}
            value={hook}
            onChange={(e) => setHook(e.target.value)}
            placeholder="Baker/baker Visual Hook: turn their name into a vivid action linked onto their feature..."
            className="w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2.5 text-[16px] sm:text-[14px]"
          />
          <button
            type="submit"
            className="atlas-press inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-[8px] bg-[#1D5FD6] px-5 py-2.5 text-[14px] font-bold text-white sm:min-h-0 sm:w-auto"
          >
            <RefreshCw size={14} strokeWidth={2} absoluteStrokeWidth />
            Save to Names Gym
          </button>
        </form>
      )}
    </div>
  );
}
