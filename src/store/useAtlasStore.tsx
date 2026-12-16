import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { get, set } from 'idb-keyval';
import type {
  AtlasState,
  BookSummary,
  BrainAnimalResult,
  CustomStoryDeck,
  DailyHabitLog,
  MemoryPalace,
  PersonProfile,
  SpeedReadingSession,
  VocabCard,
} from '../types/atlas';
import { DEFAULT_PALACES, DEFAULT_PEOPLE, DEFAULT_VOCAB_CARDS, DEFAULT_CUSTOM_STORIES, DEFAULT_BODY_BINDINGS, DEFAULT_SUN_BINDINGS } from '../data/defaults';

const DB_KEY = 'superbrain_memory_atlas_v1';

export function todayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createInitialState(): AtlasState {
  const today = todayISO();
  return {
    version: 1,
    activeDay: 1,
    completedDays: [],
    dayReflections: {},
    streakDays: 1,
    lastActiveDate: today,
    habitLogs: {
      [today]: {
        date: today,
        keysCompleted: [],
        brainFoods: [],
        morningSteps: [],
        dreamNote: '',
        notToDo: ['Check phone in first 30 min after waking', 'Multitask during study blocks'],
      },
    },
    brainAnimal: null,
    palaces: DEFAULT_PALACES,
    customStories: DEFAULT_CUSTOM_STORIES,
    periodicCustomHooks: {},
    periodicMastered: [],
    mathCustomHooks: {},
    mathMastered: [],
    bodyFolderBindings: DEFAULT_BODY_BINDINGS,
    sunListBindings: DEFAULT_SUN_BINDINGS,
    people: DEFAULT_PEOPLE,
    vocabCards: DEFAULT_VOCAB_CARDS,
    speedSessions: [],
    kwikStartCompleted: [],
    focusRecallMode: false,
    customBookSummaries: [],
    digestedBookIds: [],
    bookNotes: {},
    bookChecklistDone: {},
    bookQuizPassed: {},
    staircaseLockEnabled: true,
  };
}

interface AtlasContextValue {
  state: AtlasState;
  loaded: boolean;
  saveStatus: 'saved' | 'saving' | 'error';
  setActiveDay: (day: number) => void;
  toggleCompleteDay: (day: number) => void;
  saveDayReflection: (day: number, text: string) => void;
  updateTodayHabit: (updater: (log: DailyHabitLog) => DailyHabitLog) => void;
  toggleKwikStartDay: (day: number) => void;
  saveBrainAnimal: (result: BrainAnimalResult) => void;
  upsertPalace: (palace: MemoryPalace) => void;
  deletePalace: (id: string) => void;
  upsertCustomStory: (deck: CustomStoryDeck) => void;
  deleteCustomStory: (id: string) => void;
  setPeriodicHook: (atomicNumber: number, hook: string) => void;
  togglePeriodicMastered: (atomicNumber: number) => void;
  setMathHook: (key: string, hook: string) => void;
  toggleMathMastered: (key: string) => void;
  setBodyBinding: (station: number, item: string) => void;
  setSunBinding: (station: number, item: string) => void;
  addPerson: (person: PersonProfile) => void;
  togglePersonMastered: (id: string) => void;
  updateVocabCard: (card: VocabCard) => void;
  addVocabCard: (card: VocabCard) => void;
  addSpeedSession: (session: SpeedReadingSession) => void;
  upsertBookSummary: (book: BookSummary) => void;
  deleteBookSummary: (id: string) => void;
  toggleBookDigested: (id: string) => void;
  saveBookNote: (bookId: string, note: string) => void;
  toggleBookChecklistItem: (bookId: string, itemIndex: number, totalItems: number) => void;
  recordBookQuizPass: (bookId: string, score: number, total: number, totalChecklistItems: number) => void;
  toggleStaircaseLock: () => void;
  exportBackupJSON: () => string;
  importBackupJSON: (raw: string) => { ok: boolean; error?: string };
  resetAllData: () => void;
}

const AtlasContext = createContext<AtlasContextValue | null>(null);

function computeStreak(prevLast: string, prevStreak: number, today: string): number {
  if (prevLast === today) return Math.max(1, prevStreak);
  const prevDate = new Date(prevLast + 'T00:00:00');
  const currDate = new Date(today + 'T00:00:00');
  const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / 86400000);
  if (diffDays === 1) return prevStreak + 1;
  if (diffDays <= 0) return prevStreak;
  return 1;
}

export function AtlasProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AtlasState>(() => createInitialState());
  const [loaded, setLoaded] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'error'>('saved');
  const saveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    get<AtlasState>(DB_KEY)
      .then((stored) => {
        if (!active) return;
        if (stored && typeof stored === 'object' && stored.version === 1) {
          const today = todayISO();
          const merged: AtlasState = {
            ...createInitialState(),
            ...stored,
            streakDays: computeStreak(stored.lastActiveDate || today, stored.streakDays || 1, today),
            lastActiveDate: today,
          };
          setState(merged);
        }
        setLoaded(true);
      })
      .catch(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const persist = useCallback((next: AtlasState) => {
    setSaveStatus('saving');
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
      set(DB_KEY, next)
        .then(() => setSaveStatus('saved'))
        .catch(() => setSaveStatus('error'));
    }, 180);
  }, []);

  const updateState = useCallback(
    (updater: (prev: AtlasState) => AtlasState) => {
      setState((prev) => {
        const next = updater(prev);
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const setActiveDay = useCallback(
    (day: number) => updateState((prev) => ({ ...prev, activeDay: Math.min(30, Math.max(1, day)) })),
    [updateState],
  );

  const toggleCompleteDay = useCallback(
    (day: number) =>
      updateState((prev) => {
        const exists = prev.completedDays.includes(day);
        const completedDays = exists
          ? prev.completedDays.filter((d) => d !== day)
          : [...prev.completedDays, day].sort((a, b) => a - b);
        const nextActive = !exists && day < 30 ? day + 1 : prev.activeDay;
        return { ...prev, completedDays, activeDay: nextActive };
      }),
    [updateState],
  );

  const saveDayReflection = useCallback(
    (day: number, text: string) =>
      updateState((prev) => ({
        ...prev,
        dayReflections: { ...prev.dayReflections, [day]: text },
      })),
    [updateState],
  );

  const updateTodayHabit = useCallback(
    (updater: (log: DailyHabitLog) => DailyHabitLog) =>
      updateState((prev) => {
        const today = todayISO();
        const existing: DailyHabitLog = prev.habitLogs[today] || {
          date: today,
          keysCompleted: [],
          brainFoods: [],
          morningSteps: [],
          dreamNote: '',
          notToDo: ['Check phone in first 30 min after waking', 'Multitask during study blocks'],
        };
        return {
          ...prev,
          habitLogs: { ...prev.habitLogs, [today]: updater(existing) },
        };
      }),
    [updateState],
  );

  const toggleKwikStartDay = useCallback(
    (day: number) =>
      updateState((prev) => {
        const has = prev.kwikStartCompleted.includes(day);
        return {
          ...prev,
          kwikStartCompleted: has
            ? prev.kwikStartCompleted.filter((d) => d !== day)
            : [...prev.kwikStartCompleted, day].sort((a, b) => a - b),
        };
      }),
    [updateState],
  );

  const saveBrainAnimal = useCallback(
    (result: BrainAnimalResult) => updateState((prev) => ({ ...prev, brainAnimal: result })),
    [updateState],
  );

  const upsertPalace = useCallback(
    (palace: MemoryPalace) =>
      updateState((prev) => {
        const idx = prev.palaces.findIndex((p) => p.id === palace.id);
        const palaces = idx >= 0 ? prev.palaces.map((p) => (p.id === palace.id ? palace : p)) : [...prev.palaces, palace];
        return { ...prev, palaces };
      }),
    [updateState],
  );

  const deletePalace = useCallback(
    (id: string) => updateState((prev) => ({ ...prev, palaces: prev.palaces.filter((p) => p.id !== id) })),
    [updateState],
  );

  const upsertCustomStory = useCallback(
    (deck: CustomStoryDeck) =>
      updateState((prev) => {
        const idx = prev.customStories.findIndex((d) => d.id === deck.id);
        const customStories =
          idx >= 0 ? prev.customStories.map((d) => (d.id === deck.id ? deck : d)) : [deck, ...prev.customStories];
        return { ...prev, customStories };
      }),
    [updateState],
  );

  const deleteCustomStory = useCallback(
    (id: string) =>
      updateState((prev) => ({ ...prev, customStories: prev.customStories.filter((d) => d.id !== id) })),
    [updateState],
  );

  const setPeriodicHook = useCallback(
    (atomicNumber: number, hook: string) =>
      updateState((prev) => ({
        ...prev,
        periodicCustomHooks: { ...prev.periodicCustomHooks, [atomicNumber]: hook },
      })),
    [updateState],
  );

  const togglePeriodicMastered = useCallback(
    (atomicNumber: number) =>
      updateState((prev) => {
        const has = prev.periodicMastered.includes(atomicNumber);
        return {
          ...prev,
          periodicMastered: has
            ? prev.periodicMastered.filter((n) => n !== atomicNumber)
            : [...prev.periodicMastered, atomicNumber].sort((a, b) => a - b),
        };
      }),
    [updateState],
  );

  const setMathHook = useCallback(
    (key: string, hook: string) =>
      updateState((prev) => ({
        ...prev,
        mathCustomHooks: { ...prev.mathCustomHooks, [key]: hook },
      })),
    [updateState],
  );

  const toggleMathMastered = useCallback(
    (key: string) =>
      updateState((prev) => {
        const has = prev.mathMastered.includes(key);
        return {
          ...prev,
          mathMastered: has ? prev.mathMastered.filter((k) => k !== key) : [...prev.mathMastered, key],
        };
      }),
    [updateState],
  );

  const setBodyBinding = useCallback(
    (station: number, item: string) =>
      updateState((prev) => ({
        ...prev,
        bodyFolderBindings: { ...prev.bodyFolderBindings, [station]: item },
      })),
    [updateState],
  );

  const setSunBinding = useCallback(
    (station: number, item: string) =>
      updateState((prev) => ({
        ...prev,
        sunListBindings: { ...prev.sunListBindings, [station]: item },
      })),
    [updateState],
  );

  const addPerson = useCallback(
    (person: PersonProfile) => updateState((prev) => ({ ...prev, people: [person, ...prev.people] })),
    [updateState],
  );

  const togglePersonMastered = useCallback(
    (id: string) =>
      updateState((prev) => ({
        ...prev,
        people: prev.people.map((p) => (p.id === id ? { ...p, mastered: !p.mastered } : p)),
      })),
    [updateState],
  );

  const updateVocabCard = useCallback(
    (card: VocabCard) =>
      updateState((prev) => ({
        ...prev,
        vocabCards: prev.vocabCards.map((c) => (c.id === card.id ? card : c)),
      })),
    [updateState],
  );

  const addVocabCard = useCallback(
    (card: VocabCard) => updateState((prev) => ({ ...prev, vocabCards: [card, ...prev.vocabCards] })),
    [updateState],
  );

  const addSpeedSession = useCallback(
    (session: SpeedReadingSession) =>
      updateState((prev) => ({
        ...prev,
        speedSessions: [session, ...prev.speedSessions].slice(0, 40),
      })),
    [updateState],
  );

  const upsertBookSummary = useCallback(
    (book: BookSummary) =>
      updateState((prev) => {
        const list = prev.customBookSummaries || [];
        const idx = list.findIndex((b) => b.id === book.id);
        const customBookSummaries = idx >= 0 ? list.map((b) => (b.id === book.id ? book : b)) : [book, ...list];
        return { ...prev, customBookSummaries };
      }),
    [updateState],
  );

  const deleteBookSummary = useCallback(
    (id: string) =>
      updateState((prev) => ({
        ...prev,
        customBookSummaries: (prev.customBookSummaries || []).filter((b) => b.id !== id),
        digestedBookIds: (prev.digestedBookIds || []).filter((bid) => bid !== id),
      })),
    [updateState],
  );

  const toggleBookDigested = useCallback(
    (id: string) =>
      updateState((prev) => {
        const current = prev.digestedBookIds || [];
        const has = current.includes(id);
        return {
          ...prev,
          digestedBookIds: has ? current.filter((x) => x !== id) : [...current, id],
        };
      }),
    [updateState],
  );

  const saveBookNote = useCallback(
    (bookId: string, note: string) =>
      updateState((prev) => ({
        ...prev,
        bookNotes: { ...(prev.bookNotes || {}), [bookId]: note },
      })),
    [updateState],
  );

  const toggleBookChecklistItem = useCallback(
    (bookId: string, itemIndex: number, totalItems: number) =>
      updateState((prev) => {
        const map = prev.bookChecklistDone || {};
        const curr = map[bookId] || [];
        const nextItems = curr.includes(itemIndex)
          ? curr.filter((i) => i !== itemIndex)
          : [...curr, itemIndex].sort((a, b) => a - b);
        const allChecked = totalItems > 0 && nextItems.length >= totalItems;
        const quizPassed = Boolean((prev.bookQuizPassed || {})[bookId]);
        const currentDigested = prev.digestedBookIds || [];
        const digestedBookIds =
          allChecked && quizPassed && !currentDigested.includes(bookId)
            ? [...currentDigested, bookId]
            : currentDigested;

        return {
          ...prev,
          bookChecklistDone: { ...map, [bookId]: nextItems },
          digestedBookIds,
        };
      }),
    [updateState],
  );

  const recordBookQuizPass = useCallback(
    (bookId: string, score: number, total: number, totalChecklistItems: number) =>
      updateState((prev) => {
        const nextQuizMap = {
          ...(prev.bookQuizPassed || {}),
          [bookId]: { score, total, passedAt: todayISO() },
        };
        const checkedCount = ((prev.bookChecklistDone || {})[bookId] || []).length;
        const allChecked = totalChecklistItems === 0 || checkedCount >= totalChecklistItems;
        const currentDigested = prev.digestedBookIds || [];
        const digestedBookIds =
          allChecked && !currentDigested.includes(bookId)
            ? [...currentDigested, bookId]
            : currentDigested;

        return {
          ...prev,
          bookQuizPassed: nextQuizMap,
          digestedBookIds,
        };
      }),
    [updateState],
  );

  const toggleStaircaseLock = useCallback(
    () =>
      updateState((prev) => ({
        ...prev,
        staircaseLockEnabled: !(prev.staircaseLockEnabled ?? true),
      })),
    [updateState],
  );

  const exportBackupJSON = useCallback(() => JSON.stringify(state, null, 2), [state]);

  const importBackupJSON = useCallback(
    (raw: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(raw) as Partial<AtlasState>;
        if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
          return { ok: false, error: 'Backup file does not match Memory Atlas v1 format.' };
        }
        const merged: AtlasState = { ...createInitialState(), ...parsed };
        setState(merged);
        persist(merged);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Invalid JSON file. Choose a previously exported Memory Atlas backup.' };
      }
    },
    [persist],
  );

  const resetAllData = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
    persist(fresh);
  }, [persist]);

  return (
    <AtlasContext.Provider
      value={{
        state,
        loaded,
        saveStatus,
        setActiveDay,
        toggleCompleteDay,
        saveDayReflection,
        updateTodayHabit,
        toggleKwikStartDay,
        saveBrainAnimal,
        upsertPalace,
        deletePalace,
        upsertCustomStory,
        deleteCustomStory,
        setPeriodicHook,
        togglePeriodicMastered,
        setMathHook,
        toggleMathMastered,
        setBodyBinding,
        setSunBinding,
        addPerson,
        togglePersonMastered,
        updateVocabCard,
        addVocabCard,
        addSpeedSession,
        upsertBookSummary,
        deleteBookSummary,
        toggleBookDigested,
        saveBookNote,
        toggleBookChecklistItem,
        recordBookQuizPass,
        toggleStaircaseLock,
        exportBackupJSON,
        importBackupJSON,
        resetAllData,
      }}
    >
      {children}
    </AtlasContext.Provider>
  );
}

export function useAtlas(): AtlasContextValue {
  const ctx = useContext(AtlasContext);
  if (!ctx) throw new Error('useAtlas must be used within AtlasProvider');
  return ctx;
}
