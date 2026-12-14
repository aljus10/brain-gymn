import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useAtlas, todayISO } from '../store/useAtlasStore';
import { useHorizontalSwipe } from '../hooks/useHorizontalSwipe';
import type { CustomStoryDeck, CustomStoryLink } from '../types/atlas';

export function CustomStoriesView() {
  const { state, upsertCustomStory, deleteCustomStory } = useAtlas();
  const [selectedId, setSelectedId] = useState<string>(state.customStories[0]?.id || '');
  const [mode, setMode] = useState<'play' | 'recall' | 'create'>('play');
  const [stepIdx, setStepIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  // Recall mode
  const [reverse, setReverse] = useState(false);
  const [recallAnswers, setRecallAnswers] = useState<Record<number, string>>({});
  const [graded, setGraded] = useState(false);

  // Create new deck form
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Personal Study Deck');
  const [description, setDescription] = useState('');
  const [draftLinks, setDraftLinks] = useState<CustomStoryLink[]>([
    { id: 'd1', cue: '', detail: 'Step 01', actionVerb: 'LAUNCHES', vividHook: '' },
    { id: 'd2', cue: '', detail: 'Step 02', actionVerb: 'SMASHES', vividHook: '' },
    { id: 'd3', cue: '', detail: 'Step 03', actionVerb: 'UNLOCKS', vividHook: '' },
  ]);

  const activeDeck = state.customStories.find((d) => d.id === selectedId) || state.customStories[0];
  const activeLink = activeDeck?.links[stepIdx] || activeDeck?.links[0];

  const storySwipe = useHorizontalSwipe(
    () => {
      if (!activeDeck) return;
      setAutoPlay(false);
      setStepIdx((i) => Math.min(activeDeck.links.length - 1, i + 1));
    },
    () => {
      setAutoPlay(false);
      setStepIdx((i) => Math.max(0, i - 1));
    },
    mode !== 'play' || !activeDeck,
  );

  useEffect(() => {
    if (!autoPlay || mode !== 'play' || !activeDeck) return;
    const timer = window.setInterval(() => {
      setStepIdx((i) => {
        if (i >= activeDeck.links.length - 1) {
          setAutoPlay(false);
          return i;
        }
        return i + 1;
      });
    }, 4200);
    return () => window.clearInterval(timer);
  }, [autoPlay, mode, activeDeck]);

  const handleSaveDeck = (e: React.FormEvent) => {
    e.preventDefault();
    const validLinks = draftLinks.filter((l) => l.cue.trim().length > 0);
    if (!title.trim() || validLinks.length < 2) return;
    const deck: CustomStoryDeck = {
      id: `story-${Date.now()}`,
      title: title.trim(),
      category: category.trim() || 'Personal Study Deck',
      description: description.trim() || 'Custom chain-linking story built for permanent active recall.',
      createdAt: todayISO(),
      links: validLinks.map((l, idx) => ({
        ...l,
        id: `link-${Date.now()}-${idx}`,
        detail: l.detail.trim() || `Item ${String(idx + 1).padStart(2, '0')}`,
        actionVerb: l.actionVerb.trim().toUpperCase() || 'LINKS',
        vividHook: l.vividHook.trim() || `Picture ${l.cue} bursting vividly into the next link.`,
      })),
    };
    upsertCustomStory(deck);
    setSelectedId(deck.id);
    setStepIdx(0);
    setMode('play');
    setTitle('');
    setDescription('');
    setDraftLinks([
      { id: 'd1', cue: '', detail: 'Step 01', actionVerb: 'LAUNCHES', vividHook: '' },
      { id: 'd2', cue: '', detail: 'Step 02', actionVerb: 'SMASHES', vividHook: '' },
      { id: 'd3', cue: '', detail: 'Step 03', actionVerb: 'UNLOCKS', vividHook: '' },
    ]);
  };

  const recallList = activeDeck ? (reverse ? [...activeDeck.links].reverse() : activeDeck.links) : [];
  const recallMatches = recallList.filter((item, idx) => {
    const val = (recallAnswers[idx] || '').trim().toLowerCase();
    return val.length > 0 && item.cue.toLowerCase().includes(val);
  }).length;

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <header className="atlas-sheet flex flex-col gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-[21px] font-extrabold text-[#131C2B] sm:text-[26px]">Custom Story Campaigns</h1>
          <p className="mt-1 text-[13px] text-[#42526B] sm:text-[14px]">
            Turn any personal study list—exams, book chapters, speeches, or formulas—into an animated Chain-Linking story.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
          <button
            type="button"
            onClick={() => setMode('play')}
            className={`atlas-press min-h-[42px] rounded-[8px] px-2.5 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
              mode === 'play' ? 'bg-[#1D5FD6] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
            }`}
          >
            Theater
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('recall');
              setGraded(false);
              setRecallAnswers({});
            }}
            className={`atlas-press min-h-[42px] rounded-[8px] px-2.5 py-2 text-[13px] font-bold sm:min-h-0 sm:px-3.5 sm:text-[13.5px] ${
              mode === 'recall' ? 'bg-[#1D5FD6] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
            }`}
          >
            Recall
          </button>
          <button
            type="button"
            onClick={() => setMode('create')}
            className={`atlas-press inline-flex min-h-[42px] items-center justify-center gap-1 rounded-[8px] px-2.5 py-2 text-[13px] font-bold sm:min-h-0 sm:gap-1.5 sm:px-3.5 sm:text-[13.5px] ${
              mode === 'create' ? 'bg-[#D94826] text-white' : 'bg-[#14243E] text-white hover:bg-[#1E355C]'
            }`}
          >
            <Plus size={15} strokeWidth={2.2} absoluteStrokeWidth />
            New
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-[300px_1fr]">
        {/* Deck Selector — compact horizontal rail on phone/tablet, vertical list on xl desktop */}
        <aside className="atlas-sheet p-3.5 sm:p-4">
          <h2 className="px-1 text-[14.5px] font-bold text-[#131C2B] sm:text-[15px]">
            Saved Story Decks ({state.customStories.length})
          </h2>
          <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-0.5 xl:mt-3 xl:block xl:space-y-2 xl:overflow-visible xl:pb-0">
            {state.customStories.map((deck) => {
              const sel = activeDeck?.id === deck.id && mode !== 'create';
              return (
                <div
                  key={deck.id}
                  className={`flex min-w-[215px] shrink-0 items-start justify-between gap-2 rounded-[8px] border p-3 xl:min-w-0 ${
                    sel ? 'border-[#1D5FD6] bg-[#EBF2FF]' : 'border-[#DCE4F0] bg-[#F8FAFC]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(deck.id);
                      setStepIdx(0);
                      setAutoPlay(false);
                      setMode('play');
                    }}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="font-mono text-[10.5px] font-bold text-[#1D5FD6]">{deck.category}</div>
                    <div className="mt-0.5 truncate text-[14px] font-bold text-[#131C2B]">{deck.title}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#52637A]">
                      {deck.links.length} STORY BEATS
                    </div>
                  </button>
                  {deck.id !== 'fire-hydrant-classic' && (
                    <button
                      type="button"
                      aria-label={`Delete ${deck.title}`}
                      onClick={() => deleteCustomStory(deck.id)}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-[#64748B] hover:text-[#D94826]"
                    >
                      <Trash2 size={14} strokeWidth={1.8} absoluteStrokeWidth />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Panel */}
        <div>
          {mode === 'play' && activeDeck && activeLink && (
            <section {...storySwipe} className="atlas-blueprint p-4 sm:p-6 lg:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-[18px] font-extrabold text-white sm:text-[21px]">{activeDeck.title}</h2>
                  <p className="mt-0.5 text-[13px] text-[#A9C2E6] sm:mt-1 sm:text-[13.5px]">{activeDeck.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (stepIdx >= activeDeck.links.length - 1) setStepIdx(0);
                    setAutoPlay((p) => !p);
                  }}
                  className="atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[7px] bg-[#D94826] px-4 py-2 text-[13px] font-bold text-white hover:bg-[#B83A1C] sm:min-h-0"
                >
                  {autoPlay ? <Pause size={14} strokeWidth={2.2} absoluteStrokeWidth /> : <Play size={14} strokeWidth={2.2} absoluteStrokeWidth />}
                  {autoPlay ? 'Pause Cinema' : 'Auto-Play Story'}
                </button>
              </div>

              <div className="no-scrollbar mt-4 flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:mt-5 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {activeDeck.links.map((link, idx) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => {
                      setStepIdx(idx);
                      setAutoPlay(false);
                    }}
                    className={`atlas-press tabular min-h-[38px] shrink-0 rounded-[6px] border px-3 py-1.5 font-mono text-[12px] font-bold sm:min-h-0 ${
                      idx === stepIdx
                        ? 'border-[#D94826] bg-[#D94826] text-white'
                        : 'border-[#2E4D80] bg-[#152847] text-[#B8D0F2] hover:border-[#628DD1]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} · {link.cue}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeLink.id}
                  initial={{ opacity: 0, transform: 'translateX(16px)' }}
                  animate={{ opacity: 1, transform: 'translateX(0px)' }}
                  exit={{ opacity: 0, transform: 'translateX(-16px)' }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  className="mt-4 rounded-[10px] border border-[#2C4B7E] bg-[#0D1B33] p-4 sm:mt-6 sm:p-6"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="tabular rounded bg-[#1D5FD6] px-2.5 py-1 font-mono text-[12px] font-bold text-white">
                      BEAT {String(stepIdx + 1).padStart(2, '0')} / {String(activeDeck.links.length).padStart(2, '0')}
                    </span>
                    <span className="rounded bg-[#D94826] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                      {activeLink.actionVerb}
                    </span>
                    <span className="font-mono text-[12px] text-[#95BDFB]">{activeLink.detail}</span>
                  </div>

                  <div className="mt-3.5 font-display text-[26px] font-extrabold text-white sm:mt-4 sm:text-[32px]">
                    {activeLink.cue}
                  </div>
                  <p className="mt-2.5 max-w-[65ch] text-[16.5px] leading-[1.55] text-[#E8F1FF] sm:mt-3 sm:text-[18px] sm:leading-[1.6]">
                    {activeLink.vividHook}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#25406E] pt-4 sm:mt-6 sm:flex sm:items-center sm:justify-between">
                    <button
                      type="button"
                      disabled={stepIdx === 0}
                      onClick={() => {
                        setAutoPlay(false);
                        setStepIdx((i) => Math.max(0, i - 1));
                      }}
                      className="atlas-press inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[7px] border border-[#345894] bg-[#172B4D] px-3.5 py-2 text-[13.5px] font-semibold text-white disabled:opacity-40 sm:min-h-0 sm:text-[13px]"
                    >
                      <ArrowLeft size={14} strokeWidth={2} absoluteStrokeWidth />
                      Prev
                    </button>
                    <button
                      type="button"
                      disabled={stepIdx === activeDeck.links.length - 1}
                      onClick={() => {
                        setAutoPlay(false);
                        setStepIdx((i) => Math.min(activeDeck.links.length - 1, i + 1));
                      }}
                      className="atlas-press inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[7px] bg-[#1D5FD6] px-4 py-2 text-[13.5px] font-bold text-white hover:bg-[#174EB3] disabled:opacity-40 sm:min-h-0 sm:text-[13px]"
                    >
                      Next Beat
                      <ArrowRight size={14} strokeWidth={2} absoluteStrokeWidth />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </section>
          )}

          {mode === 'recall' && activeDeck && (
            <section className="atlas-sheet p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[20px]">
                    Blind Recall Test ({reverse ? 'Backward' : 'Forward'}) · {activeDeck.title}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-[#52637A] sm:text-[13.5px]">
                    Walk the visual movie in your mind and type each item in {reverse ? 'reverse' : 'exact'} order.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setReverse((r) => !r);
                    setRecallAnswers({});
                    setGraded(false);
                  }}
                  className="atlas-press inline-flex min-h-[40px] items-center gap-1.5 rounded-[7px] border border-[#C8D4E4] bg-[#F3F5F8] px-3 py-2 text-[13px] font-semibold text-[#131C2B] sm:min-h-0"
                >
                  <RefreshCw size={14} strokeWidth={2} absoluteStrokeWidth />
                  {reverse ? 'Test Forward' : 'Test Backward'}
                </button>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 sm:grid-cols-2">
                {recallList.map((item, idx) => {
                  const val = recallAnswers[idx] || '';
                  const isOk = graded && val.trim().length > 0 && item.cue.toLowerCase().includes(val.trim().toLowerCase());
                  return (
                    <div key={item.id} className="rounded-[8px] border border-[#DCE4F0] bg-[#F8FAFC] p-3">
                      <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#52637A]">
                        <span>POSITION {String(idx + 1).padStart(2, '0')}</span>
                        {graded && (
                          <span className={isOk ? 'text-[#147A50]' : 'text-[#D94826]'}>
                            {isOk ? 'MATCHED' : `KEY: ${item.cue}`}
                          </span>
                        )}
                      </div>
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => setRecallAnswers((prev) => ({ ...prev, [idx]: e.target.value }))}
                        placeholder="Type recalled cue..."
                        className="mt-2 w-full rounded-[6px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] text-[#131C2B] sm:text-[14px]"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2EAF3] pt-4">
                <button
                  type="button"
                  onClick={() => setGraded(true)}
                  className="atlas-press min-h-[44px] w-full rounded-[8px] bg-[#1D5FD6] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0 sm:w-auto"
                >
                  Grade Recall
                </button>
                {graded && (
                  <div className="tabular font-mono text-[15px] font-bold text-[#147A50]">
                    SCORE: {recallMatches} / {recallList.length} RECALLED
                  </div>
                )}
              </div>
            </section>
          )}

          {mode === 'create' && (
            <form onSubmit={handleSaveDeck} className="atlas-sheet space-y-4 p-4 sm:space-y-5 sm:p-6">
              <div>
                <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[20px]">Draft a New Story Campaign</h2>
                <p className="mt-1 text-[13px] text-[#52637A] sm:text-[13.5px]">
                  Link 2 to 15 items with exaggerated action verbs so you can animate and test them anytime.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label htmlFor="story-title" className="block text-[13px] font-semibold text-[#131C2B]">
                    Campaign Title
                  </label>
                  <input
                    id="story-title"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., OSI Network Layers or Book Chapter Key Points"
                    className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2 text-[16px] sm:text-[14px]"
                  />
                </div>
                <div>
                  <label htmlFor="story-cat" className="block text-[13px] font-semibold text-[#131C2B]">
                    Category
                  </label>
                  <input
                    id="story-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Science, Exam, Work, Book..."
                    className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2 text-[16px] sm:text-[14px]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="story-desc" className="block text-[13px] font-semibold text-[#131C2B]">
                  Setting / Premise
                </label>
                <input
                  id="story-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Where does this vivid mental movie take place?"
                  className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2 text-[16px] sm:text-[14px]"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[13.5px] font-bold text-[#131C2B]">Story Beats ({draftLinks.length})</span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftLinks((prev) => [
                        ...prev,
                        {
                          id: `d-${Date.now()}`,
                          cue: '',
                          detail: `Step ${String(prev.length + 1).padStart(2, '0')}`,
                          actionVerb: 'COLLIDES',
                          vividHook: '',
                        },
                      ])
                    }
                    className="atlas-press inline-flex min-h-[38px] items-center gap-1 rounded-md border border-[#C8D4E4] bg-[#F3F5F8] px-3 py-1.5 text-[12.5px] font-semibold text-[#131C2B] sm:min-h-0"
                  >
                    <Plus size={13} strokeWidth={2.2} absoluteStrokeWidth />
                    Add Beat
                  </button>
                </div>

                {draftLinks.map((link, idx) => (
                  <div key={link.id} className="grid grid-cols-1 gap-2.5 rounded-[8px] border border-[#DCE4F0] bg-[#F8FAFC] p-3.5 sm:grid-cols-[1fr_140px]">
                    <input
                      type="text"
                      value={link.cue}
                      onChange={(e) =>
                        setDraftLinks((prev) => prev.map((l, i) => (i === idx ? { ...l, cue: e.target.value } : l)))
                      }
                      placeholder={`Beat ${idx + 1} Item to Memorize (e.g. Mitochondria)`}
                      className="rounded-[6px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] font-semibold sm:text-[13.5px]"
                    />
                    <input
                      type="text"
                      value={link.actionVerb}
                      onChange={(e) =>
                        setDraftLinks((prev) =>
                          prev.map((l, i) => (i === idx ? { ...l, actionVerb: e.target.value } : l)),
                        )
                      }
                      placeholder="ACTION VERB"
                      className="rounded-[6px] border border-[#B9C8DC] bg-white px-3 py-2 font-mono text-[16px] font-bold uppercase sm:text-[12px]"
                    />
                    <textarea
                      rows={2}
                      value={link.vividHook}
                      onChange={(e) =>
                        setDraftLinks((prev) =>
                          prev.map((l, i) => (i === idx ? { ...l, vividHook: e.target.value } : l)),
                        )
                      }
                      placeholder="Describe the absurd, exaggerated action connecting this item to the next..."
                      className="rounded-[6px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] sm:col-span-2 sm:text-[13px]"
                    />
                  </div>
                ))}
              </div>

              <button
                type="submit"
                className="atlas-press min-h-[46px] w-full rounded-[8px] bg-[#1D5FD6] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0 sm:w-auto"
              >
                Save &amp; Launch Story Campaign
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
