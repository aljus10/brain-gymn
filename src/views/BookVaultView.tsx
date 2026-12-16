import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileJson,
  Layers,
  Lock,
  PenTool,
  Plus,
  RotateCcw,
  Search,
  ShieldOff,
  Sparkles,
  Trash2,
  Unlock,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BOOK_BUILDER_AI_PROMPT,
  CURATED_BOOK_SUMMARIES,
  STAIRCASE_TIERS,
  bookSummaryToStoryDeck,
  getBookDigestionGate,
  parseImportedBookJSON,
} from '../data/bookVault';
import { todayISO, useAtlas } from '../store/useAtlasStore';
import type { BookPillar, BookSummary, RouteId, StaircaseTier } from '../types/atlas';

interface BookVaultViewProps {
  onNavigate: (route: RouteId) => void;
}

const SOURCE_BADGE: Record<BookSummary['sourceType'], { label: string; cls: string }> = {
  'decoded-local': { label: 'DECODED LOCAL', cls: 'bg-[#147A50] text-white' },
  'curated-briefing': { label: 'CURATED BRIEFING', cls: 'bg-[#1D5FD6] text-white' },
  'user-built': { label: 'USER BUILT', cls: 'bg-[#D94826] text-white' },
};

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function BookVaultView({ onNavigate }: BookVaultViewProps) {
  const {
    state,
    upsertBookSummary,
    deleteBookSummary,
    saveBookNote,
    toggleBookChecklistItem,
    recordBookQuizPass,
    toggleStaircaseLock,
    upsertCustomStory,
  } = useAtlas();

  const [mode, setMode] = useState<'vault' | 'builder'>('vault');
  const [builderTab, setBuilderTab] = useState<'form' | 'json'>('form');
  const [activeTier, setActiveTier] = useState<StaircaseTier>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBookId, setSelectedBookId] = useState<string>('jim-kwik-decoded');
  const [storySentNotice, setStorySentNotice] = useState<string | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Interactive Scenario Quiz state (scoped to active book)
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [retakingQuiz, setRetakingQuiz] = useState(false);

  const digestionRef = useRef<HTMLDivElement | null>(null);

  // JSON Import state
  const [jsonDraft, setJsonDraft] = useState('');
  const [jsonError, setJsonError] = useState<string | null>(null);

  // Guided Form Builder state
  const [fTitle, setFTitle] = useState('');
  const [fAuthor, setFAuthor] = useState('');
  const [fTier, setFTier] = useState<StaircaseTier>(2);
  const [fCategory, setFCategory] = useState('');
  const [fThesis, setFThesis] = useState('');
  const [fPillars, setFPillars] = useState<BookPillar[]>([
    { title: '1. Core Mechanism', points: [{ lead: '', detail: '' }] },
    { title: '2. Daily Application', points: [{ lead: '', detail: '' }] },
  ]);
  const [fModels, setFModels] = useState<{ label: string; explanation: string }[]>([
    { label: '', explanation: '' },
  ]);
  const [fFloor, setFFloor] = useState('');
  const [fFlow, setFFlow] = useState('');
  const [fNotToDo, setFNotToDo] = useState('');
  const [fPrompt, setFPrompt] = useState('');
  const [fDelta, setFDelta] = useState('');

  const lockEnabled = state.staircaseLockEnabled ?? true;

  const allBooks = useMemo(() => {
    const combined = [...CURATED_BOOK_SUMMARIES, ...(state.customBookSummaries || [])];
    return combined.sort((a, b) => a.tier - b.tier || a.orderInTier - b.orderInTier);
  }, [state.customBookSummaries]);

  const curatedOrder = useMemo(() => CURATED_BOOK_SUMMARIES.map((b) => b.id), []);
  const digestedSet = useMemo(() => new Set(state.digestedBookIds || []), [state.digestedBookIds]);

  const isBookUnlocked = (book: BookSummary): boolean => {
    if (!lockEnabled || book.sourceType === 'user-built') return true;
    const idx = curatedOrder.indexOf(book.id);
    // Rung 01 (Limitless) & Rung 02 (Jim Kwik Decoded) start unlocked so learner can clear Tier 1 immediately
    if (idx <= 1) return true;
    if (digestedSet.has(book.id)) return true;
    const prevId = curatedOrder[idx - 1];
    return Boolean(prevId && digestedSet.has(prevId));
  };

  const getUnlockPrereq = (book: BookSummary): BookSummary | null => {
    const idx = curatedOrder.indexOf(book.id);
    if (idx <= 1) return null;
    for (let i = idx - 1; i >= 1; i--) {
      const candidate = CURATED_BOOK_SUMMARIES[i];
      if (!digestedSet.has(candidate.id) && isBookUnlocked(candidate)) {
        return candidate;
      }
    }
    return CURATED_BOOK_SUMMARIES[idx - 1] || null;
  };

  const visibleBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return allBooks.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          b.coreThesis.toLowerCase().includes(q),
      );
    }
    return allBooks.filter((b) => b.tier === activeTier);
  }, [allBooks, activeTier, searchQuery]);

  const activeBook = useMemo(() => {
    const direct = allBooks.find((b) => b.id === selectedBookId);
    if (direct && (searchQuery.trim() || direct.tier === activeTier)) return direct;
    return visibleBooks[0] || allBooks[0];
  }, [allBooks, selectedBookId, visibleBooks, activeTier, searchQuery]);

  const activeTierMeta = STAIRCASE_TIERS.find((t) => t.tier === (activeBook?.tier || activeTier)) || STAIRCASE_TIERS[0];
  const globalIdx = allBooks.findIndex((b) => b.id === activeBook?.id);
  const prevBook = globalIdx > 0 ? allBooks[globalIdx - 1] : null;
  const nextBook = globalIdx >= 0 && globalIdx < allBooks.length - 1 ? allBooks[globalIdx + 1] : null;

  const resetQuizLocal = () => {
    setQuizIdx(0);
    setSelectedOption(null);
    setQuizCorrectCount(0);
    setQuizFinished(false);
    setRetakingQuiz(false);
  };

  const selectBook = (book: BookSummary) => {
    setSelectedBookId(book.id);
    setActiveTier(book.tier);
    setStorySentNotice(null);
    resetQuizLocal();
  };

  const handleSendToStoryTheater = (book: BookSummary) => {
    const deck = bookSummaryToStoryDeck(book, todayISO());
    upsertCustomStory(deck);
    setStorySentNotice(`"${deck.title}" added to Custom Stories!`);
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(BOOK_BUILDER_AI_PROMPT);
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 2200);
    } catch {
      setCopiedPrompt(false);
    }
  };

  const handleImportJson = (e: React.FormEvent) => {
    e.preventDefault();
    const res = parseImportedBookJSON(jsonDraft);
    if (!res.ok) {
      setJsonError(res.error);
      return;
    }
    setJsonError(null);
    upsertBookSummary(res.book);
    selectBook(res.book);
    setJsonDraft('');
    setMode('vault');
  };

  const handleSaveFormBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fTitle.trim() || !fAuthor.trim() || !fThesis.trim()) return;

    const cleanedPillars: BookPillar[] = fPillars
      .map((p) => ({
        title: p.title.trim(),
        points: p.points
          .filter((pt) => pt.lead.trim() && pt.detail.trim())
          .map((pt) => ({ lead: pt.lead.trim(), detail: pt.detail.trim() })),
      }))
      .filter((p) => p.title && p.points.length > 0);

    if (cleanedPillars.length === 0) return;

    const cleanedModels = fModels
      .filter((m) => m.label.trim() && m.explanation.trim())
      .map((m) => ({ label: m.label.trim(), explanation: m.explanation.trim() }));

    const tierCount = allBooks.filter((b) => b.tier === fTier).length;
    const created: BookSummary = {
      id: `user-book-${Date.now()}`,
      tier: fTier,
      orderInTier: tierCount + 1,
      title: fTitle.trim(),
      author: fAuthor.trim(),
      category: fCategory.trim() || 'Personal Library',
      sourceType: 'user-built',
      readTimeMin: Math.max(4, Math.min(12, cleanedPillars.length * 2)),
      coreThesis: fThesis.trim(),
      pillars: cleanedPillars,
      mentalModels:
        cleanedModels.length > 0
          ? cleanedModels
          : [{ label: 'Core Thesis', explanation: fThesis.trim() }],
      execution: {
        floor5Min: fFloor.trim() || 'Spend 5 minutes applying Pillar 1 to your day.',
        flow15Min: fFlow.trim() || 'Run a 15-minute written teach-back of all pillars.',
        notToDo: fNotToDo.trim() || 'Do not leave this summary passive on the shelf.',
        teachBackPrompt: fPrompt.trim() || `What single shift from ${fTitle.trim()} will you apply in the next 24 hours?`,
      },
      bottomLineDelta: fDelta.trim() || 'Added to your personal Human Upgrade Staircase.',
    };

    upsertBookSummary(created);
    selectBook(created);
    setMode('vault');

    setFTitle('');
    setFAuthor('');
    setFCategory('');
    setFThesis('');
    setFPillars([
      { title: '1. Core Mechanism', points: [{ lead: '', detail: '' }] },
      { title: '2. Daily Application', points: [{ lead: '', detail: '' }] },
    ]);
    setFModels([{ label: '', explanation: '' }]);
    setFFloor('');
    setFFlow('');
    setFNotToDo('');
    setFPrompt('');
    setFDelta('');
  };

  // Active book Digestion Gate state
  const activeUnlocked = activeBook ? isBookUnlocked(activeBook) : true;
  const activeGate = useMemo(() => (activeBook ? getBookDigestionGate(activeBook) : null), [activeBook]);
  const checkedIndices = activeBook ? state.bookChecklistDone?.[activeBook.id] || [] : [];
  const totalChecklist = activeGate?.digestionChecklist.length ?? 0;
  const checklistComplete = totalChecklist > 0 && checkedIndices.length >= totalChecklist;
  const savedQuizPass = activeBook ? state.bookQuizPassed?.[activeBook.id] || null : null;
  const quizPassed = Boolean(savedQuizPass);
  const isDigested = activeBook ? digestedSet.has(activeBook.id) : false;
  const bookNote = activeBook ? state.bookNotes?.[activeBook.id] || '' : '';

  const quizQuestions = activeGate?.masteryQuiz || [];
  const activeQuestion = quizQuestions[quizIdx] || quizQuestions[0];

  const handleSelectQuizOption = (optIdx: number) => {
    if (selectedOption !== null || !activeQuestion) return;
    setSelectedOption(optIdx);
    if (optIdx === activeQuestion.correctIndex) {
      setQuizCorrectCount((c) => c + 1);
    }
  };

  const handleAdvanceQuiz = () => {
    if (!activeBook || !activeGate) return;
    if (quizIdx < quizQuestions.length - 1) {
      setQuizIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
      if (quizCorrectCount === quizQuestions.length) {
        recordBookQuizPass(activeBook.id, quizCorrectCount, quizQuestions.length, activeGate.digestionChecklist.length);
        setRetakingQuiz(false);
      }
    }
  };

  const prereqBook = activeBook && !activeUnlocked ? getUnlockPrereq(activeBook) : null;

  return (
    <div className="space-y-3.5 sm:space-y-5">
      {/* Top Architectural Header Sheet */}
      <header className="atlas-sheet flex flex-col gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-[21px] font-extrabold text-[#131C2B] sm:text-[26px]">
            Knowledge Staircase &amp; Summary Builder
          </h1>
          <p className="mt-1 text-[13px] text-[#42526B] sm:text-[14px]">
            Eat the summary, live the checklist, pass the scenario test to earn the next rung ·{' '}
            <span className="tabular font-mono font-bold text-[#1D5FD6]">
              {digestedSet.size}/{allBooks.length} DIGESTED
            </span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:items-center">
          <button
            type="button"
            onClick={() => setMode('vault')}
            className={`atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] px-3.5 py-2 text-[13px] font-bold sm:min-h-0 sm:text-[13.5px] ${
              mode === 'vault'
                ? 'bg-[#1D5FD6] text-white'
                : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B] hover:bg-[#E7ECF4]'
            }`}
          >
            <Layers size={15} strokeWidth={2} absoluteStrokeWidth />
            Staircase ({allBooks.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('builder')}
            className={`atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] px-3.5 py-2 text-[13px] font-bold sm:min-h-0 sm:text-[13.5px] ${
              mode === 'builder'
                ? 'bg-[#D94826] text-white'
                : 'bg-[#14243E] text-white hover:bg-[#1E355C]'
            }`}
          >
            <Plus size={15} strokeWidth={2.2} absoluteStrokeWidth />
            Build Summary
          </button>
        </div>
      </header>

      {mode === 'vault' ? (
        <>
          {/* Ascending 5-Tier Staircase Selector */}
          <section className="atlas-sheet px-4 py-3.5 sm:px-5 sm:py-4">
            <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible sm:pb-0">
              {STAIRCASE_TIERS.map((t) => {
                const booksInTier = allBooks.filter((b) => b.tier === t.tier);
                const doneInTier = booksInTier.filter((b) => digestedSet.has(b.id)).length;
                const unlockedInTier = booksInTier.filter((b) => isBookUnlocked(b)).length;
                const isSelected = !searchQuery.trim() && activeTier === t.tier;
                const isTierComplete = booksInTier.length > 0 && doneInTier === booksInTier.length;
                const isTierLocked = lockEnabled && unlockedInTier === 0;

                return (
                  <button
                    key={t.tier}
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveTier(t.tier);
                      const first = booksInTier[0];
                      if (first) selectBook(first);
                    }}
                    className={`atlas-press min-w-[148px] shrink-0 rounded-[8px] border p-3 text-left sm:min-w-0 ${
                      isSelected
                        ? 'border-[#D94826] bg-[#FDF0EC]'
                        : isTierComplete
                          ? 'border-[#1D5FD6] bg-[#EBF2FF]'
                          : 'border-[#DCE4F0] bg-[#F8FAFC] hover:border-[#9EB5D6]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`tabular rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                          isSelected
                            ? 'bg-[#D94826] text-white'
                            : isTierComplete
                              ? 'bg-[#1D5FD6] text-white'
                              : 'bg-[#14243E] text-[#DCE9FF]'
                        }`}
                      >
                        {t.code}
                      </span>
                      <span className="tabular inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#52637A]">
                        {isTierLocked && <Lock size={11} strokeWidth={2.2} absoluteStrokeWidth className="text-[#7A8DA8]" />}
                        {doneInTier}/{booksInTier.length}
                      </span>
                    </div>
                    <div className="mt-1.5 font-display text-[13.5px] font-extrabold text-[#131C2B]">
                      {t.shortLabel}
                    </div>
                    {/* Ascending step elevation bar */}
                    <div className="mt-2 flex items-end gap-0.5" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <span
                          key={step}
                          style={{ height: `${step * 2.5 + 2}px` }}
                          className={`w-2 rounded-t-[2px] ${
                            step <= t.tier
                              ? isSelected
                                ? 'bg-[#D94826]'
                                : isTierComplete
                                  ? 'bg-[#1D5FD6]'
                                  : 'bg-[#8FA9CE]'
                              : 'bg-[#DCE4F0]'
                          }`}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex flex-col gap-2.5 border-t border-[#E6EDF6] pt-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="text-[13.5px] font-bold text-[#131C2B]">
                  {searchQuery.trim()
                    ? `Search results across all 5 tiers (${visibleBooks.length})`
                    : `${activeTierMeta.code} · ${activeTierMeta.name}`}
                </div>
                <p className="mt-0.5 text-[12.5px] text-[#52637A]">
                  {searchQuery.trim() ? 'Showing matching books by title, author, or theme.' : activeTierMeta.mission}
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={toggleStaircaseLock}
                  aria-pressed={lockEnabled}
                  className={`atlas-press inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-[7px] border px-3 py-1.5 font-mono text-[11px] font-bold sm:min-h-0 ${
                    lockEnabled
                      ? 'border-[#14243E] bg-[#14243E] text-white'
                      : 'border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
                  }`}
                >
                  {lockEnabled ? (
                    <Lock size={12} strokeWidth={2.2} absoluteStrokeWidth className="text-[#FF9B80]" />
                  ) : (
                    <Unlock size={12} strokeWidth={2.2} absoluteStrokeWidth className="text-[#1D5FD6]" />
                  )}
                  {lockEnabled ? 'GATE ON · EARN NEXT' : 'FREE BROWSE'}
                </button>

                <div className="relative w-full sm:w-52 sm:shrink-0">
                  <Search
                    size={14}
                    strokeWidth={2}
                    absoluteStrokeWidth
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#52637A]"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search all 20+ books..."
                    className="w-full rounded-[8px] border border-[#B9C8DC] bg-[#F8FAFC] py-2 ps-8 pe-3 text-[16px] text-[#131C2B] sm:py-1.5 sm:text-[13px]"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Main Book Selector + Standardized 6-Part Reading Workbench + Digestion Gate */}
          <div className="grid grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-[300px_1fr] xl:items-start">
            {/* Left Rail (Horizontal pill strip on phones; compact sticky rail on xl desktop) */}
            <aside className="atlas-sheet p-3.5 sm:p-4 xl:sticky xl:top-5">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-[14.5px] font-bold text-[#131C2B] sm:text-[15px]">
                  {searchQuery.trim() ? 'Matched Books' : `${activeTierMeta.shortLabel} Rungs`}
                </h2>
                <span className="tabular font-mono text-[11px] font-bold text-[#52637A]">
                  {visibleBooks.length} BOOKS
                </span>
              </div>

              {visibleBooks.length === 0 ? (
                <p className="mt-3 px-1 text-[13px] text-[#52637A]">
                  No books match "{searchQuery}". Try another keyword or build a new summary.
                </p>
              ) : (
                <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1 xl:mt-3 xl:block xl:space-y-1.5 xl:overflow-visible xl:pb-0">
                  {visibleBooks.map((book, idx) => {
                    const isSel = activeBook?.id === book.id;
                    const done = digestedSet.has(book.id);
                    const unlocked = isBookUnlocked(book);
                    const checksDone = state.bookChecklistDone?.[book.id]?.length ?? 0;
                    const qPassed = Boolean(state.bookQuizPassed?.[book.id]);

                    return (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => selectBook(book)}
                        className={`atlas-press flex min-w-[218px] shrink-0 items-start justify-between gap-2.5 rounded-[8px] border p-3 text-left xl:w-full xl:min-w-0 ${
                          isSel
                            ? 'border-[#1D5FD6] bg-[#EBF2FF]'
                            : unlocked
                              ? 'border-[#DCE4F0] bg-[#F8FAFC] hover:border-[#9EB5D6]'
                              : 'border-[#E2E8F0] bg-[#F3F5F8]/80 opacity-80 hover:border-[#B9C8DC]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-[#52637A]">
                            <span
                              className={`tabular rounded px-1.5 py-0.5 ${
                                isSel
                                  ? 'bg-[#D94826] text-white'
                                  : done
                                    ? 'bg-[#147A50] text-white'
                                    : unlocked
                                      ? 'bg-[#14243E] text-white'
                                      : 'bg-[#CBD6E6] text-[#42526B]'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="truncate text-[#1D5FD6]">{book.author}</span>
                          </div>
                          <div className="mt-1 truncate text-[14px] font-bold text-[#131C2B]">{book.title}</div>
                          <div className="tabular mt-0.5 flex items-center gap-1.5 font-mono text-[10.5px] text-[#52637A]">
                            {unlocked ? (
                              <>
                                <span>LIST {checksDone}/3</span>
                                <span>·</span>
                                <span className={qPassed ? 'font-bold text-[#147A50]' : ''}>
                                  {qPassed ? 'TEST PASS' : 'TEST OPEN'}
                                </span>
                              </>
                            ) : (
                              <span>LOCKED · PASS PRIOR RUNG</span>
                            )}
                          </div>
                        </div>

                        {done ? (
                          <CheckCircle2
                            size={16}
                            strokeWidth={2.2}
                            absoluteStrokeWidth
                            className="mt-0.5 shrink-0 text-[#147A50]"
                          />
                        ) : !unlocked ? (
                          <Lock
                            size={15}
                            strokeWidth={2}
                            absoluteStrokeWidth
                            className="mt-0.5 shrink-0 text-[#64748B]"
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              )}
            </aside>

            {/* Right: Either Locked Rung Gate OR Unlocked 6-Part Summary + 2-Stage Digestion Gate */}
            {activeBook && (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeBook.id}-${activeUnlocked}`}
                  initial={{ opacity: 0, transform: 'translateY(6px)' }}
                  animate={{ opacity: 1, transform: 'translateY(0px)' }}
                  exit={{ opacity: 0, transform: 'translateY(-6px)' }}
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  className="space-y-4"
                >
                  {!activeUnlocked ? (
                    /* LOCKED RUNG PREVIEW PANEL */
                    <section className="atlas-blueprint p-5 sm:p-8">
                      <div className="inline-flex items-center gap-1.5 rounded bg-[#D94826] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                        <Lock size={12} strokeWidth={2.2} absoluteStrokeWidth />
                        LOCKED STAIRCASE RUNG · TIER 0{activeBook.tier}
                      </div>

                      <h2 className="mt-4 text-[23px] font-extrabold text-white sm:text-[28px]">{activeBook.title}</h2>
                      <div className="mt-1 text-[14px] text-[#95BDFB]">
                        {activeBook.author} · <span className="text-[#CBD8ED]">{activeBook.category}</span>
                      </div>

                      <p className="mt-4 max-w-[64ch] border-t border-[#264373] pt-4 text-[14.5px] leading-[1.6] text-[#CBD8ED]">
                        Reading summaries without digesting them turns knowledge back into shelf-help. Earn this rung by completing the{' '}
                        <strong className="text-white">Real-Life Checklist (3/3)</strong> and passing the{' '}
                        <strong className="text-white">Applied Scenario Test (3/3)</strong> on your active book first.
                      </p>

                      {prereqBook && (
                        <div className="mt-5 flex flex-col gap-3 rounded-[9px] border border-[#345894] bg-[#0D1B33] p-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="min-w-0">
                            <div className="font-mono text-[11px] font-bold text-[#FF9B80]">
                              COMPLETE THIS RUNG NEXT
                            </div>
                            <div className="mt-0.5 font-display text-[17px] font-bold text-white">
                              {prereqBook.title}
                            </div>
                            <div className="tabular mt-0.5 font-mono text-[11.5px] text-[#A9C2E6]">
                              Checklist: {state.bookChecklistDone?.[prereqBook.id]?.length ?? 0}/3 · Scenario Test:{' '}
                              {state.bookQuizPassed?.[prereqBook.id] ? 'PASSED' : 'PENDING'}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => selectBook(prereqBook)}
                            className="atlas-press inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[8px] bg-[#1D5FD6] px-4 py-2.5 text-[13.5px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0"
                          >
                            Go to Active Rung
                            <ArrowRight size={14} strokeWidth={2.2} absoluteStrokeWidth />
                          </button>
                        </div>
                      )}

                      <div className="mt-4 flex items-center justify-between border-t border-[#264373] pt-4">
                        <span className="text-[12.5px] text-[#8EB0DF]">
                          Want to peek ahead without waiting?
                        </span>
                        <button
                          type="button"
                          onClick={toggleStaircaseLock}
                          className="atlas-press inline-flex min-h-[38px] items-center gap-1.5 rounded-[7px] border border-[#345894] bg-[#172B4D] px-3 py-1.5 font-mono text-[11px] font-bold text-[#DCE9FF] hover:bg-[#223E6E] sm:min-h-0"
                        >
                          <Unlock size={12} strokeWidth={2} absoluteStrokeWidth />
                          Switch to Free Browse
                        </button>
                      </div>
                    </section>
                  ) : (
                    <>
                      {/* Blueprint Book Header & Live Digestion Gate Status */}
                      <section className="atlas-blueprint p-4 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="tabular rounded bg-[#D94826] px-2 py-0.5 font-mono text-[10.5px] font-bold text-white">
                              TIER 0{activeBook.tier}
                            </span>
                            <span
                              className={`rounded px-2 py-0.5 font-mono text-[10.5px] font-bold ${SOURCE_BADGE[activeBook.sourceType].cls}`}
                            >
                              {SOURCE_BADGE[activeBook.sourceType].label}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A9C2E6]">
                              <Clock size={12} strokeWidth={2} absoluteStrokeWidth />
                              {activeBook.readTimeMin} MIN
                            </span>
                          </div>

                          {activeBook.sourceType === 'user-built' && (
                            <button
                              type="button"
                              onClick={() => {
                                deleteBookSummary(activeBook.id);
                                selectBook(CURATED_BOOK_SUMMARIES[0]);
                              }}
                              className="atlas-press inline-flex min-h-[34px] items-center gap-1 rounded border border-[#5B3538] bg-[#2D1A22] px-2.5 py-1 text-[11.5px] font-semibold text-[#F6B2A6]"
                            >
                              <Trash2 size={12} strokeWidth={2} absoluteStrokeWidth />
                              Delete
                            </button>
                          )}
                        </div>

                        <h2 className="mt-3 text-[22px] font-extrabold text-white sm:text-[26px]">{activeBook.title}</h2>
                        <div className="mt-1 text-[13.5px] text-[#95BDFB]">
                          {activeBook.author} · <span className="text-[#CBD8ED]">{activeBook.category}</span>
                        </div>

                        <p className="mt-3.5 max-w-[68ch] border-t border-[#264373] pt-3.5 text-[15px] leading-[1.6] font-medium text-[#EEF4FD] sm:text-[15.5px]">
                          {activeBook.coreThesis}
                        </p>

                        {/* Live Digestion Gate Progress Strip */}
                        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#264373] pt-3.5 font-mono text-[11px] font-bold">
                          <span
                            className={`tabular inline-flex items-center gap-1 rounded px-2.5 py-1 ${
                              checklistComplete ? 'bg-[#147A50] text-white' : 'bg-[#172B4D] text-[#A9C2E6]'
                            }`}
                          >
                            {checklistComplete && <Check size={11} strokeWidth={2.6} absoluteStrokeWidth />}
                            LIFE CHECKLIST {checkedIndices.length}/{totalChecklist}
                          </span>
                          <span
                            className={`tabular inline-flex items-center gap-1 rounded px-2.5 py-1 ${
                              quizPassed ? 'bg-[#147A50] text-white' : 'bg-[#172B4D] text-[#A9C2E6]'
                            }`}
                          >
                            {quizPassed && <Check size={11} strokeWidth={2.6} absoluteStrokeWidth />}
                            SCENARIO TEST {quizPassed ? `PASSED (${savedQuizPass?.score}/${savedQuizPass?.total})` : 'PENDING'}
                          </span>
                          {isDigested && (
                            <span className="inline-flex items-center gap-1 rounded bg-[#1D5FD6] px-2.5 py-1 text-white">
                              <Award size={12} strokeWidth={2.2} absoluteStrokeWidth />
                              DIGESTED
                            </span>
                          )}
                        </div>

                        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                          <button
                            type="button"
                            onClick={() => digestionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                            className={`atlas-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] px-4 py-2 text-[13.5px] font-bold sm:min-h-0 ${
                              isDigested
                                ? 'bg-[#147A50] text-white hover:bg-[#116442]'
                                : 'bg-[#D94826] text-white hover:bg-[#B83A1C]'
                            }`}
                          >
                            <ArrowDown size={15} strokeWidth={2.2} absoluteStrokeWidth />
                            {isDigested ? 'View Passed Digestion Gate' : 'Digest & Take Scenario Test'}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSendToStoryTheater(activeBook)}
                            className="atlas-press inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[8px] border border-[#345894] bg-[#172B4D] px-3.5 py-2 text-[13px] font-semibold text-[#E8F1FF] hover:bg-[#223E6E] sm:min-h-0"
                          >
                            <Sparkles size={14} strokeWidth={2} absoluteStrokeWidth className="text-[#FF9B80]" />
                            Send to Story Theater
                          </button>

                          {storySentNotice && (
                            <button
                              type="button"
                              onClick={() => onNavigate('story-custom')}
                              className="atlas-press inline-flex min-h-[40px] items-center justify-center gap-1 rounded-[7px] bg-[#12382D] px-3 py-1.5 font-mono text-[11.5px] font-bold text-[#7BE0B5] sm:min-h-0"
                            >
                              <Check size={13} strokeWidth={2.4} absoluteStrokeWidth />
                              Open Story Deck →
                            </button>
                          )}
                        </div>
                      </section>

                      {/* Flush Drafting Sheet: Pillars, Mental Models, Execution Protocol, Delta */}
                      <section className="atlas-sheet p-4 sm:p-6">
                        <div className="space-y-5">
                          {activeBook.pillars.map((pillar, pIdx) => (
                            <div key={`${activeBook.id}-p-${pIdx}`} className={pIdx > 0 ? 'border-t border-[#DCE4F0] pt-5' : ''}>
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h3 className="text-[17px] font-bold text-[#131C2B] sm:text-[18px]">{pillar.title}</h3>
                                {pillar.subtitle && (
                                  <span className="font-mono text-[11px] font-semibold text-[#52637A]">{pillar.subtitle}</span>
                                )}
                              </div>

                              <div className="relative mt-2.5">
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute top-3.5 bottom-3.5 left-[4.5px] w-px bg-[#9EB5D6]"
                                />
                                <ul className="space-y-0">
                                  {pillar.points.map((pt, idx) => (
                                    <li
                                      key={idx}
                                      className="relative flex items-start gap-3 border-b border-[#E6EDF6] py-2.5 text-[13.5px] leading-[1.55] text-[#131C2B] last:border-b-0 sm:text-[14px]"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="relative z-10 mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#D94826] ring-2 ring-white"
                                      />
                                      <span className="max-w-[68ch]">
                                        <strong className="font-bold text-[#131C2B]">{pt.lead}:</strong>{' '}
                                        <span className="text-[#42526B]">{pt.detail}</span>
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Signature Mental Models */}
                        <div className="mt-6 border-t border-[#C8D4E4] pt-5">
                          <h3 className="text-[16px] font-bold text-[#131C2B] sm:text-[17px]">
                            Signature Mental Models &amp; Equations
                          </h3>
                          <div className="mt-3 divide-y divide-[#E6EDF6]">
                            {activeBook.mentalModels.map((model, idx) => (
                              <div key={idx} className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:gap-3">
                                <span className="inline-block w-fit shrink-0 rounded bg-[#EBF2FF] px-2 py-0.5 font-mono text-[11.5px] font-bold text-[#1D5FD6]">
                                  {model.label}
                                </span>
                                <span className="text-[13.5px] leading-[1.5] text-[#42526B]">{model.explanation}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Anti-Shelf-Help Execution Protocol */}
                        <div className="mt-6 border-t border-[#C8D4E4] pt-5">
                          <h3 className="text-[16px] font-bold text-[#131C2B] sm:text-[17px]">
                            Anti-Shelf-Help Execution Protocol
                          </h3>
                          <div className="mt-3 divide-y divide-[#E6EDF6] text-[13.5px]">
                            <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:gap-3">
                              <span className="inline-flex w-fit shrink-0 items-center gap-1 rounded bg-[#E8F6EF] px-2 py-0.5 font-mono text-[11px] font-bold text-[#147A50]">
                                <Zap size={11} strokeWidth={2.2} absoluteStrokeWidth />
                                5-MIN FLOOR
                              </span>
                              <span className="text-[#131C2B]">{activeBook.execution.floor5Min}</span>
                            </div>
                            <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:gap-3">
                              <span className="inline-flex w-fit shrink-0 items-center gap-1 rounded bg-[#EBF2FF] px-2 py-0.5 font-mono text-[11px] font-bold text-[#1D5FD6]">
                                <BookOpen size={11} strokeWidth={2.2} absoluteStrokeWidth />
                                15-MIN FLOW
                              </span>
                              <span className="text-[#131C2B]">{activeBook.execution.flow15Min}</span>
                            </div>
                            <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:gap-3">
                              <span className="inline-flex w-fit shrink-0 items-center gap-1 rounded bg-[#FDF0EC] px-2 py-0.5 font-mono text-[11px] font-bold text-[#D94826]">
                                <ShieldOff size={11} strokeWidth={2.2} absoluteStrokeWidth />
                                NOT-TO-DO
                              </span>
                              <span className="text-[#131C2B]">{activeBook.execution.notToDo}</span>
                            </div>
                          </div>

                          <div className="mt-4">
                            <label htmlFor={`book-note-${activeBook.id}`} className="block text-[13px] font-semibold text-[#131C2B]">
                              Teach-Back Prompt: {activeBook.execution.teachBackPrompt}
                            </label>
                            <textarea
                              id={`book-note-${activeBook.id}`}
                              rows={2}
                              value={bookNote}
                              onChange={(e) => saveBookNote(activeBook.id, e.target.value)}
                              placeholder="Capture your personal takeaway or 1 concrete action for tomorrow (auto-saved)..."
                              className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] text-[#131C2B] placeholder:text-[#64748B] focus:border-[#1D5FD6] focus:outline-none sm:text-[13.5px]"
                            />
                          </div>
                        </div>

                        {/* Bottom-Line Delta */}
                        <div className="mt-5 border-t border-[#C8D4E4] pt-4 text-[13.5px] leading-[1.55] text-[#42526B]">
                          <strong className="font-bold text-[#131C2B]">Bottom line on your Staircase:</strong>{' '}
                          {activeBook.bottomLineDelta}
                        </div>
                      </section>

                      {/* ============================================================
                          2-STAGE DIGESTION GATE (REAL-LIFE CHECKLIST + SCENARIO QUIZ)
                         ============================================================ */}
                      {activeGate && (
                        <div ref={digestionRef} className="space-y-4 scroll-mt-20">
                          {/* STAGE 1: REAL-LIFE DIGESTION CHECKLIST */}
                          <section className="atlas-sheet p-4 sm:p-6">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <h3 className="text-[18px] font-extrabold text-[#131C2B] sm:text-[19px]">
                                  Stage 1 · Real-Life Digestion Checklist
                                </h3>
                                <p className="mt-0.5 text-[13px] text-[#52637A]">
                                  Reading the summary means you ate it. Check each item honestly once you live it outside the app.
                                </p>
                              </div>
                              <span
                                className={`tabular rounded-md px-2.5 py-1 font-mono text-[11.5px] font-bold ${
                                  checklistComplete ? 'bg-[#E8F6EF] text-[#147A50]' : 'bg-[#EFF3F8] text-[#42526B]'
                                }`}
                              >
                                {checkedIndices.length}/{totalChecklist} LIVED
                              </span>
                            </div>

                            <div className="mt-4 divide-y divide-[#E6EDF6] border-t border-[#DCE4F0]">
                              {activeGate.digestionChecklist.map((item, idx) => {
                                const done = checkedIndices.includes(idx);
                                return (
                                  <button
                                    key={idx}
                                    type="button"
                                    aria-pressed={done}
                                    onClick={() => toggleBookChecklistItem(activeBook.id, idx, totalChecklist)}
                                    className="atlas-press flex min-h-[54px] w-full items-start gap-3 py-3 text-left"
                                  >
                                    <span
                                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border ${
                                        done
                                          ? 'border-[#147A50] bg-[#147A50] text-white'
                                          : 'border-[#9EB5D6] bg-white text-transparent'
                                      }`}
                                    >
                                      <Check size={14} strokeWidth={2.6} absoluteStrokeWidth />
                                    </span>
                                    <span
                                      className={`text-[14px] leading-[1.5] ${
                                        done ? 'font-semibold text-[#116442]' : 'font-medium text-[#131C2B]'
                                      }`}
                                    >
                                      {item}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </section>

                          {/* STAGE 2: APPLIED SCENARIO MASTERY QUIZ ("SOMEBODY ELSE'S DILEMMA") */}
                          <section className="atlas-blueprint p-4 sm:p-6">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <h3 className="text-[18px] font-extrabold text-white sm:text-[19px]">
                                  Stage 2 · Applied Scenario Test
                                </h3>
                                <p className="mt-0.5 text-[13px] text-[#A9C2E6]">
                                  Solve {quizQuestions.length} real-world dilemmas using {activeBook.title}’s mental models (pass {quizQuestions.length}/{quizQuestions.length} to clear Stage 2).
                                </p>
                              </div>

                              {quizPassed && !retakingQuiz ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    resetQuizLocal();
                                    setRetakingQuiz(true);
                                  }}
                                  className="atlas-press inline-flex min-h-[38px] items-center gap-1.5 rounded-[7px] border border-[#345894] bg-[#172B4D] px-3 py-1.5 font-mono text-[11.5px] font-bold text-[#DCE9FF] hover:bg-[#223E6E] sm:min-h-0"
                                >
                                  <RotateCcw size={12} strokeWidth={2} absoluteStrokeWidth />
                                  Retake Test
                                </button>
                              ) : (
                                <span className="tabular rounded bg-[#172B4D] px-2.5 py-1 font-mono text-[11.5px] font-bold text-[#95BDFB]">
                                  SCENARIO {String(quizIdx + 1).padStart(2, '0')} / {String(quizQuestions.length).padStart(2, '0')}
                                </span>
                              )}
                            </div>

                            {quizPassed && !retakingQuiz ? (
                              <div className="mt-4 rounded-[9px] border border-[#147A50] bg-[#102F27] p-4 sm:p-5">
                                <div className="flex items-center gap-2 font-mono text-[12px] font-bold text-[#7BE0B5]">
                                  <CheckCircle2 size={16} strokeWidth={2.2} absoluteStrokeWidth />
                                  SCENARIO TEST PASSED ({savedQuizPass?.score}/{savedQuizPass?.total}) · {savedQuizPass?.passedAt}
                                </div>
                                <p className="mt-1.5 text-[13.5px] text-[#D8F3E6]">
                                  {checklistComplete
                                    ? `Both Digestion Gates cleared! You have earned the next rung on your Staircase.`
                                    : `Scenario comprehension verified! Finish your remaining Real-Life Checklist item(s) in Stage 1 above to unlock the next book.`}
                                </p>
                              </div>
                            ) : quizFinished ? (
                              <div className="mt-4 rounded-[9px] border border-[#345894] bg-[#0D1B33] p-4 sm:p-5">
                                <div className="tabular font-mono text-[13px] font-bold text-[#FF9B80]">
                                  SCORE: {quizCorrectCount} / {quizQuestions.length} — NEED {quizQuestions.length}/{quizQuestions.length} TO PASS
                                </div>
                                <p className="mt-1.5 text-[14px] leading-relaxed text-[#CBD8ED]">
                                  Review the mental model explanations above and retry—passing 100% locks these decisions into real-world instinct.
                                </p>
                                <button
                                  type="button"
                                  onClick={() => {
                                    resetQuizLocal();
                                    setRetakingQuiz(true);
                                  }}
                                  className="atlas-press mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] bg-[#D94826] px-4 py-2 text-[13.5px] font-bold text-white hover:bg-[#B83A1C] sm:min-h-0"
                                >
                                  <RotateCcw size={14} strokeWidth={2.2} absoluteStrokeWidth />
                                  Retry Scenario Test
                                </button>
                              </div>
                            ) : (
                              activeQuestion && (
                                <div className="mt-4 rounded-[9px] border border-[#2C4B7E] bg-[#0D1B33] p-4 sm:p-5">
                                  <p className="text-[15px] leading-[1.6] font-semibold text-white sm:text-[16px]">
                                    {activeQuestion.scenario}
                                  </p>

                                  <div className="mt-4 space-y-2.5">
                                    {activeQuestion.options.map((opt, idx) => {
                                      const isPicked = selectedOption === idx;
                                      const isRight = idx === activeQuestion.correctIndex;
                                      const answered = selectedOption !== null;

                                      let styleCls =
                                        'border-[#2E4D80] bg-[#152847] text-[#E4ECF7] hover:border-[#6B94D4] hover:bg-[#1B345C]';
                                      if (answered && isRight) {
                                        styleCls = 'border-[#147A50] bg-[#12382D] text-[#E6FAF0]';
                                      } else if (answered && isPicked && !isRight) {
                                        styleCls = 'border-[#D94826] bg-[#3C1B1A] text-[#FCE4DF]';
                                      } else if (answered) {
                                        styleCls = 'border-[#223B66] bg-[#11223E] text-[#7D9BC7] opacity-70';
                                      }

                                      return (
                                        <button
                                          key={idx}
                                          type="button"
                                          disabled={answered}
                                          onClick={() => handleSelectQuizOption(idx)}
                                          className={`atlas-press flex min-h-[50px] w-full items-start gap-3 rounded-[8px] border px-3.5 py-3 text-left text-[13.5px] leading-[1.5] sm:text-[14px] ${styleCls}`}
                                        >
                                          <span
                                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded font-mono text-[11.5px] font-extrabold ${
                                              answered && isRight
                                                ? 'bg-[#147A50] text-white'
                                                : answered && isPicked && !isRight
                                                  ? 'bg-[#D94826] text-white'
                                                  : 'bg-[#0D1A30] text-[#95BDFB]'
                                            }`}
                                          >
                                            {OPTION_LETTERS[idx]}
                                          </span>
                                          <span>{opt}</span>
                                        </button>
                                      );
                                    })}
                                  </div>

                                  {selectedOption !== null && (
                                    <div className="mt-4 flex flex-col gap-3 border-t border-[#264373] pt-4 sm:flex-row sm:items-center sm:justify-between">
                                      <div className="text-[13.5px] leading-[1.5] text-[#DCE9FF]">
                                        <strong
                                          className={
                                            selectedOption === activeQuestion.correctIndex
                                              ? 'text-[#7BE0B5]'
                                              : 'text-[#FF9B80]'
                                          }
                                        >
                                          {selectedOption === activeQuestion.correctIndex ? 'Exact judgment: ' : 'Mental model check: '}
                                        </strong>
                                        {activeQuestion.explanation}
                                      </div>

                                      <button
                                        type="button"
                                        onClick={handleAdvanceQuiz}
                                        className="atlas-press inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[8px] bg-[#1D5FD6] px-4 py-2 text-[13.5px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0"
                                      >
                                        {quizIdx < quizQuestions.length - 1 ? 'Next Scenario' : 'Complete Test'}
                                        <ArrowRight size={14} strokeWidth={2.2} absoluteStrokeWidth />
                                      </button>
                                    </div>
                                  )}
                                </div>
                              )
                            )}

                            {/* EARNED UNLOCK BANNER WHEN DIGESTED */}
                            {isDigested && nextBook && (
                              <div className="mt-4 flex flex-col gap-3 rounded-[9px] border border-[#1D5FD6] bg-[#13294F] p-4 sm:flex-row sm:items-center sm:justify-between">
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#7BE0B5]">
                                    <Award size={14} strokeWidth={2.2} absoluteStrokeWidth />
                                    RUNG CLEARED · NEXT BOOK UNLOCKED
                                  </div>
                                  <div className="mt-0.5 font-display text-[17px] font-bold text-white">
                                    Next Up: {nextBook.title}
                                  </div>
                                  <div className="text-[12.5px] text-[#A9C2E6]">
                                    Tier 0{nextBook.tier} · {nextBook.author}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => selectBook(nextBook)}
                                  className="atlas-press inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[8px] bg-[#147A50] px-4 py-2.5 text-[13.5px] font-bold text-white hover:bg-[#116442] sm:min-h-0"
                                >
                                  Climb to Next Book
                                  <ArrowRight size={14} strokeWidth={2.2} absoluteStrokeWidth />
                                </button>
                              </div>
                            )}

                            {/* Staircase Prev / Next Footer */}
                            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#264373] pt-4 sm:flex sm:items-center sm:justify-between">
                              <button
                                type="button"
                                disabled={!prevBook}
                                onClick={() => prevBook && selectBook(prevBook)}
                                className="atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] border border-[#345894] bg-[#172B4D] px-3.5 py-2 text-[13px] font-bold text-[#DCE9FF] hover:bg-[#223E6E] disabled:opacity-40 sm:min-h-0"
                              >
                                <ArrowLeft size={14} strokeWidth={2} absoluteStrokeWidth />
                                <span className="truncate">{prevBook ? prevBook.title : 'Start'}</span>
                              </button>
                              <button
                                type="button"
                                disabled={!nextBook}
                                onClick={() => nextBook && selectBook(nextBook)}
                                className="atlas-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] bg-[#1D5FD6] px-4 py-2 text-[13px] font-bold text-white hover:bg-[#174EB3] disabled:opacity-40 sm:min-h-0"
                              >
                                {nextBook && !isBookUnlocked(nextBook) && (
                                  <Lock size={12} strokeWidth={2.2} absoluteStrokeWidth />
                                )}
                                <span className="truncate">{nextBook ? nextBook.title : 'Top Rung'}</span>
                                <ArrowRight size={14} strokeWidth={2} absoluteStrokeWidth />
                              </button>
                            </div>
                          </section>
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </>
      ) : (
        /* SUMMARY BUILDER STUDIO (GUIDED FORM OR AI JSON IMPORT) */
        <section className="atlas-sheet mx-auto max-w-4xl p-4 sm:p-6">
          <div className="flex flex-col gap-3 border-b border-[#DCE4F0] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[19px] font-extrabold text-[#131C2B] sm:text-[21px]">
                Standardized 6-Part Book Summary Builder
              </h2>
              <p className="mt-1 text-[13px] text-[#52637A]">
                Every book added automatically includes a Real-Life Digestion Checklist and Applied Scenario Test.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => setBuilderTab('form')}
                className={`atlas-press inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[7px] px-3 py-2 text-[13px] font-bold sm:min-h-0 ${
                  builderTab === 'form' ? 'bg-[#1D5FD6] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
                }`}
              >
                <PenTool size={13} strokeWidth={2} absoluteStrokeWidth />
                Guided Form
              </button>
              <button
                type="button"
                onClick={() => setBuilderTab('json')}
                className={`atlas-press inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[7px] px-3 py-2 text-[13px] font-bold sm:min-h-0 ${
                  builderTab === 'json' ? 'bg-[#1D5FD6] text-white' : 'border border-[#C8D4E4] bg-[#F3F5F8] text-[#42526B]'
                }`}
              >
                <FileJson size={13} strokeWidth={2} absoluteStrokeWidth />
                AI JSON Import
              </button>
            </div>
          </div>

          {builderTab === 'json' ? (
            <div className="mt-5 space-y-4">
              <div className="atlas-blueprint p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-display text-[16px] font-bold text-white">
                      Step 1: Copy the Summary + Digestion Gate AI Prompt
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-[#A9C2E6]">
                      Generates the 6-part summary PLUS a 3-item Real-Life Checklist and 3 situational scenario questions in one valid JSON payload.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPrompt}
                    className="atlas-press inline-flex min-h-[40px] items-center gap-1.5 rounded-[7px] bg-[#D94826] px-3.5 py-2 text-[12.5px] font-bold text-white hover:bg-[#B83A1C] sm:min-h-0"
                  >
                    {copiedPrompt ? <Check size={14} strokeWidth={2.4} absoluteStrokeWidth /> : <Copy size={14} strokeWidth={2} absoluteStrokeWidth />}
                    {copiedPrompt ? 'Copied Prompt!' : 'Copy Prompt'}
                  </button>
                </div>
              </div>

              <form onSubmit={handleImportJson} className="space-y-3">
                <label htmlFor="book-json-import" className="block text-[13px] font-bold text-[#131C2B]">
                  Step 2: Paste Generated Book JSON Below
                </label>
                <textarea
                  id="book-json-import"
                  rows={10}
                  value={jsonDraft}
                  onChange={(e) => {
                    setJsonDraft(e.target.value);
                    setJsonError(null);
                  }}
                  placeholder='{ "title": "Dopamine Nation", "author": "Anna Lembke", "tier": 5, "digestionChecklist": [...], "masteryQuiz": [...] }'
                  className="w-full rounded-[8px] border border-[#B9C8DC] bg-[#F8FAFC] p-3.5 font-mono text-[14px] text-[#131C2B] sm:text-[12.5px]"
                />
                {jsonError && (
                  <div className="rounded-[7px] bg-[#FDF0EC] px-3.5 py-2.5 text-[13px] font-semibold text-[#A83217]">
                    {jsonError}
                  </div>
                )}
                <button
                  type="submit"
                  className="atlas-press min-h-[46px] w-full rounded-[8px] bg-[#1D5FD6] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0 sm:w-auto"
                >
                  Import Book into Staircase
                </button>
              </form>
            </div>
          ) : (
            <form onSubmit={handleSaveFormBook} className="mt-5 space-y-5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="bf-title" className="block text-[13px] font-semibold text-[#131C2B]">
                    Book Title *
                  </label>
                  <input
                    id="bf-title"
                    required
                    value={fTitle}
                    onChange={(e) => setFTitle(e.target.value)}
                    placeholder="e.g., Meditations"
                    className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2 text-[16px] sm:text-[14px]"
                  />
                </div>
                <div>
                  <label htmlFor="bf-author" className="block text-[13px] font-semibold text-[#131C2B]">
                    Author *
                  </label>
                  <input
                    id="bf-author"
                    required
                    value={fAuthor}
                    onChange={(e) => setFAuthor(e.target.value)}
                    placeholder="e.g., Marcus Aurelius"
                    className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2 text-[16px] sm:text-[14px]"
                  />
                </div>
                <div>
                  <label htmlFor="bf-tier" className="block text-[13px] font-semibold text-[#131C2B]">
                    Staircase Tier
                  </label>
                  <select
                    id="bf-tier"
                    value={fTier}
                    onChange={(e) => setFTier(Number(e.target.value) as StaircaseTier)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2 text-[16px] sm:text-[14px]"
                  >
                    {STAIRCASE_TIERS.map((t) => (
                      <option key={t.tier} value={t.tier}>
                        {t.code} — {t.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="bf-cat" className="block text-[13px] font-semibold text-[#131C2B]">
                    Domain / Category
                  </label>
                  <input
                    id="bf-cat"
                    value={fCategory}
                    onChange={(e) => setFCategory(e.target.value)}
                    placeholder="e.g., Stoicism, Investing, Medicine"
                    className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2 text-[16px] sm:text-[14px]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="bf-thesis" className="block text-[13px] font-semibold text-[#131C2B]">
                  Irreducible Core Thesis (1–2 sentences) *
                </label>
                <textarea
                  id="bf-thesis"
                  required
                  rows={2}
                  value={fThesis}
                  onChange={(e) => setFThesis(e.target.value)}
                  placeholder="What is the single central shift this book argues for?"
                  className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3.5 py-2 text-[16px] sm:text-[14px]"
                />
              </div>

              <div className="space-y-4 border-t border-[#DCE4F0] pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-bold text-[#131C2B]">Structured Pillars ({fPillars.length})</span>
                  <button
                    type="button"
                    onClick={() =>
                      setFPillars((prev) => [
                        ...prev,
                        { title: `${prev.length + 1}. Pillar Heading`, points: [{ lead: '', detail: '' }] },
                      ])
                    }
                    className="atlas-press inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[#C8D4E4] bg-[#F3F5F8] px-3 py-1.5 text-[12.5px] font-semibold text-[#131C2B] sm:min-h-0"
                  >
                    <Plus size={13} strokeWidth={2.2} absoluteStrokeWidth />
                    Add Pillar
                  </button>
                </div>

                {fPillars.map((pillar, pIdx) => (
                  <div key={pIdx} className="space-y-2.5 border-t border-[#E6EDF6] pt-3.5">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={pillar.title}
                        onChange={(e) =>
                          setFPillars((prev) => prev.map((p, i) => (i === pIdx ? { ...p, title: e.target.value } : p)))
                        }
                        placeholder="Pillar heading..."
                        className="flex-1 rounded-[7px] border border-[#B9C8DC] bg-[#F8FAFC] px-3 py-2 text-[16px] font-bold text-[#131C2B] sm:text-[14px]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setFPillars((prev) =>
                            prev.map((p, i) =>
                              i === pIdx ? { ...p, points: [...p.points, { lead: '', detail: '' }] } : p,
                            ),
                          )
                        }
                        className="atlas-press min-h-[38px] shrink-0 rounded-md border border-[#C8D4E4] bg-white px-2.5 py-1.5 text-[12px] font-semibold text-[#1D5FD6] sm:min-h-0"
                      >
                        + Point
                      </button>
                    </div>

                    {pillar.points.map((pt, ptIdx) => (
                      <div key={ptIdx} className="grid grid-cols-1 gap-2 sm:grid-cols-[220px_1fr]">
                        <input
                          type="text"
                          value={pt.lead}
                          onChange={(e) =>
                            setFPillars((prev) =>
                              prev.map((p, i) =>
                                i === pIdx
                                  ? {
                                      ...p,
                                      points: p.points.map((item, j) =>
                                        j === ptIdx ? { ...item, lead: e.target.value } : item,
                                      ),
                                    }
                                  : p,
                              ),
                            )
                          }
                          placeholder="Bold principle label..."
                          className="rounded-[6px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] font-semibold sm:text-[13.5px]"
                        />
                        <input
                          type="text"
                          value={pt.detail}
                          onChange={(e) =>
                            setFPillars((prev) =>
                              prev.map((p, i) =>
                                i === pIdx
                                  ? {
                                      ...p,
                                      points: p.points.map((item, j) =>
                                        j === ptIdx ? { ...item, detail: e.target.value } : item,
                                      ),
                                    }
                                  : p,
                              ),
                            )
                          }
                          placeholder="Concrete mechanism, example, or number..."
                          className="rounded-[6px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] sm:text-[13.5px]"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 border-t border-[#DCE4F0] pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-bold text-[#131C2B]">Signature Mental Models</span>
                  <button
                    type="button"
                    onClick={() => setFModels((prev) => [...prev, { label: '', explanation: '' }])}
                    className="atlas-press inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[#C8D4E4] bg-[#F3F5F8] px-2.5 py-1 text-[12px] font-semibold text-[#131C2B] sm:min-h-0"
                  >
                    <Plus size={12} strokeWidth={2.2} absoluteStrokeWidth />
                    Add Model
                  </button>
                </div>
                {fModels.map((m, idx) => (
                  <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-[220px_1fr]">
                    <input
                      type="text"
                      value={m.label}
                      onChange={(e) =>
                        setFModels((prev) => prev.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)))
                      }
                      placeholder="Equation or Contrast..."
                      className="rounded-[6px] border border-[#B9C8DC] bg-white px-3 py-2 font-mono text-[16px] sm:text-[13px]"
                    />
                    <input
                      type="text"
                      value={m.explanation}
                      onChange={(e) =>
                        setFModels((prev) =>
                          prev.map((x, i) => (i === idx ? { ...x, explanation: e.target.value } : x)),
                        )
                      }
                      placeholder="One-line practical meaning..."
                      className="rounded-[6px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] sm:text-[13.5px]"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-[#DCE4F0] pt-4 sm:grid-cols-2">
                <input
                  type="text"
                  value={fFloor}
                  onChange={(e) => setFFloor(e.target.value)}
                  placeholder="5-Min Floor Action (low-energy day)..."
                  className="rounded-[7px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] sm:text-[13.5px]"
                />
                <input
                  type="text"
                  value={fFlow}
                  onChange={(e) => setFFlow(e.target.value)}
                  placeholder="15-Min Flow Action (applied drill)..."
                  className="rounded-[7px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] sm:text-[13.5px]"
                />
                <input
                  type="text"
                  value={fNotToDo}
                  onChange={(e) => setFNotToDo(e.target.value)}
                  placeholder="Not-To-Do Guardrail..."
                  className="rounded-[7px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] sm:text-[13.5px]"
                />
                <input
                  type="text"
                  value={fPrompt}
                  onChange={(e) => setFPrompt(e.target.value)}
                  placeholder="Active Teach-Back Question..."
                  className="rounded-[7px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] sm:text-[13.5px]"
                />
                <input
                  type="text"
                  value={fDelta}
                  onChange={(e) => setFDelta(e.target.value)}
                  placeholder="Bottom-Line Delta (what this adds to your Staircase)..."
                  className="rounded-[7px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] sm:col-span-2 sm:text-[13.5px]"
                />
              </div>

              <button
                type="submit"
                className="atlas-press min-h-[46px] w-full rounded-[8px] bg-[#1D5FD6] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#174EB3] sm:min-h-0 sm:w-auto"
              >
                Save Book Summary to Staircase
              </button>
            </form>
          )}
        </section>
      )}
    </div>
  );
}
