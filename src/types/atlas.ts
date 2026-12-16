export type RouteId =
  | 'refresher'
  | 'book-vault'
  | 'habits'
  | 'brain-code'
  | 'story-periodic'
  | 'story-math'
  | 'story-custom'
  | 'body-sun'
  | 'chain-theater'
  | 'memory-palace'
  | 'names-faces'
  | 'vocab-numbers'
  | 'speed-reading';

export type StaircaseTier = 1 | 2 | 3 | 4 | 5;

export interface BookPillarPoint {
  lead: string;
  detail: string;
}

export interface BookPillar {
  title: string;
  subtitle?: string;
  points: BookPillarPoint[];
}

export interface BookQuizQuestion {
  id: string;
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BookSummary {
  id: string;
  tier: StaircaseTier;
  orderInTier: number;
  title: string;
  author: string;
  category: string;
  sourceType: 'decoded-local' | 'curated-briefing' | 'user-built';
  readTimeMin: number;
  coreThesis: string;
  pillars: BookPillar[];
  mentalModels: { label: string; explanation: string }[];
  execution: {
    floor5Min: string;
    flow15Min: string;
    notToDo: string;
    teachBackPrompt: string;
  };
  bottomLineDelta: string;
  digestionChecklist?: string[];
  masteryQuiz?: BookQuizQuestion[];
}

export type BrainAnimalCode = 'C' | 'O' | 'D' | 'E';

export interface BrainAnimalResult {
  dominant: BrainAnimalCode;
  scores: Record<BrainAnimalCode, number>;
  completedAt: string;
}

export interface LociStation {
  id: string;
  order: number;
  landmark: string;
  topic: string;
  vividHook: string;
  x: number; // 0-100 percentage coordinate on blueprint floorplan
  y: number;
}

export interface MemoryPalace {
  id: string;
  name: string;
  location: string;
  purpose: string;
  stations: LociStation[];
}

export interface CustomStoryLink {
  id: string;
  cue: string;
  detail: string;
  vividHook: string;
  actionVerb: string;
}

export interface CustomStoryDeck {
  id: string;
  title: string;
  category: string;
  description: string;
  links: CustomStoryLink[];
  createdAt: string;
}

export interface PersonProfile {
  id: string;
  name: string;
  role: string;
  context: string;
  distinctFeature: string;
  visualHook: string;
  avatarSeed: {
    skin: string;
    hair: string;
    shirt: string;
    accent: string;
    glasses?: boolean;
  };
  mastered?: boolean;
}

export interface VocabCard {
  id: string;
  term: string;
  language: string;
  meaning: string;
  soundAlike: string;
  visualStory: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewDate: string; // YYYY-MM-DD
}

export interface SpeedReadingSession {
  id: string;
  date: string;
  wpm: number;
  mode: 'assessment' | 'pacer' | 'drill-4321';
  wordsRead: number;
}

export interface DailyHabitLog {
  date: string; // YYYY-MM-DD
  keysCompleted: string[]; // key IDs from 10 Keys
  brainFoods: string[]; // food IDs from Top 10 Brain Foods
  morningSteps: string[];
  dreamNote: string;
  notToDo: string[];
}

export interface AtlasState {
  version: number;
  activeDay: number; // 1..30
  completedDays: number[];
  dayReflections: Record<number, string>;
  streakDays: number;
  lastActiveDate: string;
  habitLogs: Record<string, DailyHabitLog>;
  brainAnimal: BrainAnimalResult | null;
  palaces: MemoryPalace[];
  customStories: CustomStoryDeck[];
  periodicCustomHooks: Record<number, string>; // atomicNumber -> custom user hook
  periodicMastered: number[];
  mathCustomHooks: Record<string, string>; // "7x8" -> custom hook
  mathMastered: string[];
  bodyFolderBindings: Record<number, string>; // 1..10 -> custom bound item
  sunListBindings: Record<number, string>; // 1..10 -> custom bound item
  people: PersonProfile[];
  vocabCards: VocabCard[];
  speedSessions: SpeedReadingSession[];
  kwikStartCompleted: number[]; // 1..13
  focusRecallMode: boolean;
  customBookSummaries: BookSummary[];
  digestedBookIds: string[];
  bookNotes: Record<string, string>;
  bookChecklistDone: Record<string, number[]>;
  bookQuizPassed: Record<string, { score: number; total: number; passedAt: string }>;
  staircaseLockEnabled: boolean;
}
