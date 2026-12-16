import type { BookQuizQuestion, BookSummary, CustomStoryDeck, StaircaseTier } from '../types/atlas';
import { BOOKS_TIERS_1_TO_2 } from './booksTiers1to2';
import { BOOKS_TIERS_3_TO_5 } from './booksTiers3to5';
import { DIGESTION_GATES_TIERS_1_TO_2, type BookDigestionGate } from './digestionGatesTiers1to2';
import { DIGESTION_GATES_TIERS_3_TO_5 } from './digestionGatesTiers3to5';

export interface StaircaseTierMeta {
  tier: StaircaseTier;
  code: string;
  name: string;
  shortLabel: string;
  mission: string;
  domains: string;
}

export const STAIRCASE_TIERS: StaircaseTierMeta[] = [
  {
    tier: 1,
    code: 'TIER 01',
    name: 'Mindset & Brain OS',
    shortLabel: 'Mindset',
    mission: 'Rewire identity, dismantle ego resistance, and install cognitive learning mechanics.',
    domains: 'Accelerated Learning · Growth Mindset · Overcoming Resistance',
  },
  {
    tier: 2,
    code: 'TIER 02',
    name: 'Execution & Time Systems',
    shortLabel: 'Execution',
    mission: 'Turn insight into automatic daily defaults, deep monotasking, and anti-scroll guardrails.',
    domains: 'Habit Engineering · Deep Work · Priority Management',
  },
  {
    tier: 3,
    code: 'TIER 03',
    name: 'Financial Literacy & Leverage',
    shortLabel: 'Finance',
    mission: 'Master calm money psychology, compounding math, permissionless leverage, and investing.',
    domains: 'Money Behavior · Index & Value Investing · Leverage',
  },
  {
    tier: 4,
    code: 'TIER 04',
    name: 'Business & Creation',
    shortLabel: 'Business',
    mission: 'Escape the solo technician trap to engineer offers, strategy, and validated products.',
    domains: 'Business Systems · Offer Value · Strategy · Shipping',
  },
  {
    tier: 5,
    code: 'TIER 05',
    name: 'Health, Longevity & Systems',
    shortLabel: 'Mastery',
    mission: 'Upgrade biological hardware with medical-grade literacy and sharpen judgment under uncertainty.',
    domains: 'Sleep Neuroscience · Medicine 3.0 · Biases · Systems',
  },
];

const ALL_GATES: Record<string, BookDigestionGate> = {
  ...DIGESTION_GATES_TIERS_1_TO_2,
  ...DIGESTION_GATES_TIERS_3_TO_5,
};

export const CURATED_BOOK_SUMMARIES: BookSummary[] = [...BOOKS_TIERS_1_TO_2, ...BOOKS_TIERS_3_TO_5].map((book) => ({
  ...book,
  digestionChecklist: book.digestionChecklist || ALL_GATES[book.id]?.digestionChecklist,
  masteryQuiz: book.masteryQuiz || ALL_GATES[book.id]?.masteryQuiz,
}));

/**
 * Returns the real-life Digestion Checklist and Scenario Mastery Quiz for any book.
 * Guarantees user-built books without custom quiz questions still get a meaningful
 * 3-item checklist + 2-question applied recall test derived from their pillars.
 */
export function getBookDigestionGate(book: BookSummary): BookDigestionGate {
  const checklist =
    book.digestionChecklist && book.digestionChecklist.length > 0
      ? book.digestionChecklist
      : [
          `Executed the 5-Min Floor rep: ${book.execution.floor5Min}`,
          `Applied the 15-Min Flow drill: ${book.execution.flow15Min}`,
          `Protected the Not-To-Do guardrail: ${book.execution.notToDo}`,
        ];

  if (book.masteryQuiz && book.masteryQuiz.length > 0) {
    return { digestionChecklist: checklist, masteryQuiz: book.masteryQuiz };
  }

  const firstPillar = book.pillars[0];
  const firstPoint = firstPillar?.points[0];
  const firstModel = book.mentalModels[0];

  const fallbackQuiz: BookQuizQuestion[] = [
    {
      id: `${book.id}-auto-q1`,
      scenario: `A friend asks you for the single highest-leverage takeaway from "${book.title}" by ${book.author} before deciding how to act today. Which response captures its core thesis?`,
      options: [
        'Just read the summary passively once and move straight to the next book.',
        book.coreThesis,
        'Wait until you have 3 uninterrupted hours of motivation before doing anything.',
      ],
      correctIndex: 1,
      explanation: `Core thesis of ${book.title}: ${book.coreThesis}`,
    },
    {
      id: `${book.id}-auto-q2`,
      scenario: firstPoint
        ? `Someone faces the exact problem addressed in "${firstPillar.title}". Applying "${firstPoint.lead}", what is the soundest action?`
        : `How should you apply "${firstModel?.label || book.title}" in real life without burning out?`,
      options: [
        firstPoint ? firstPoint.detail : book.execution.floor5Min,
        book.execution.notToDo.replace(/^Never\s+/i, 'Routinely '),
        'Ignore small daily steps and rely solely on occasional bursts of willpower.',
      ],
      correctIndex: 0,
      explanation: firstModel
        ? `${firstModel.label}: ${firstModel.explanation}`
        : `Apply ${book.execution.floor5Min}`,
    },
  ];

  return { digestionChecklist: checklist, masteryQuiz: fallbackQuiz };
}

/**
 * Converts any BookSummary into an animated CustomStoryDeck so the learner can
 * immediately lock the book's core pillars & mental models via Chain Linking.
 */
export function bookSummaryToStoryDeck(book: BookSummary, createdAt: string): CustomStoryDeck {
  const verbs = ['LAUNCHES', 'ANCHORS', 'IGNITES', 'FORGES', 'LOCKS', 'REVEALS'];
  const pillarLinks = book.pillars.map((pillar, idx) => ({
    id: `bk-p-${book.id}-${idx}`,
    cue: pillar.title.replace(/^\d+\.\s*/, ''),
    detail: `Tier 0${book.tier} · Pillar 0${idx + 1}`,
    actionVerb: verbs[idx % verbs.length],
    vividHook: pillar.points
      .slice(0, 2)
      .map((pt) => `${pt.lead}: ${pt.detail}`)
      .join(' — '),
  }));

  const modelLinks = book.mentalModels.slice(0, 2).map((model, idx) => ({
    id: `bk-m-${book.id}-${idx}`,
    cue: model.label,
    detail: `Mental Model`,
    actionVerb: 'CRYSTALLIZES',
    vividHook: model.explanation,
  }));

  return {
    id: `book-story-${book.id}`,
    title: `${book.title} — Core Chain`,
    category: `Tier 0${book.tier} · ${book.category}`,
    description: `${book.author} — ${book.coreThesis}`,
    createdAt,
    links: [...pillarLinks, ...modelLinks],
  };
}

/**
 * Copyable AI prompt template matching .agents/rules/book-summary-builder.md
 * including the 2-Stage Digestion Gate (Real-Life Checklist + Applied Scenario Quiz).
 */
export const BOOK_BUILDER_AI_PROMPT = `Distill the book "[BOOK TITLE]" by [AUTHOR] into a single valid JSON object matching Memory Atlas's 6-Part Book Summary Builder + Digestion Gate schema.

Rules:
- Crisp, high-density, practical (70% of the book's operational value in 5-7 min).
- No fluff, no invented quotes, and no fabricated page numbers.
- Group into 3-4 pillars with 3-4 sharp { "lead", "detail" } points each.
- Include 2-3 sticky mentalModels, Anti-Shelf-Help execution (floor5Min, flow15Min, notToDo, teachBackPrompt), and bottomLineDelta.
- Include "digestionChecklist": 3 concrete, observable real-life actions to verify I actually lived the book.
- Include "masteryQuiz": 3 realistic scenario questions framed around someone else's dilemma (not rote trivia), each with 3 options, correctIndex (0, 1, or 2), and explanation.
- Choose tier: 1 (Mindset), 2 (Execution), 3 (Finance), 4 (Business), or 5 (Longevity & Systems).

Return ONLY raw JSON in this exact shape:
{
  "title": "Book Title",
  "author": "Author Name",
  "tier": 2,
  "category": "Short Domain Label",
  "readTimeMin": 6,
  "coreThesis": "1-2 sentence irreducible thesis.",
  "pillars": [
    {
      "title": "1. Pillar Heading",
      "points": [
        { "lead": "Crisp principle label", "detail": "Concrete mechanism, number, or metaphor." }
      ]
    }
  ],
  "mentalModels": [
    { "label": "Equation or Contrast", "explanation": "One-sentence operational meaning." }
  ],
  "execution": {
    "floor5Min": "Smallest 5-minute action for low-energy days.",
    "flow15Min": "Deeper 15-minute applied exercise.",
    "notToDo": "Specific comfort trap or guardrail to block.",
    "teachBackPrompt": "Active recall reflection question."
  },
  "bottomLineDelta": "What is distinct here vs. earlier staircase rungs.",
  "digestionChecklist": [
    "Real-life concrete action #1 I completed outside the app.",
    "Real-life concrete action #2 I completed outside the app.",
    "Real-life concrete action #3 I completed outside the app."
  ],
  "masteryQuiz": [
    {
      "id": "q1",
      "scenario": "Realistic dilemma involving a friend, coworker, or builder...",
      "options": ["Option A", "Option B", "Option C"],
      "correctIndex": 1,
      "explanation": "Why this option applies the book's real mental model."
    }
  ]
}`;

export function parseImportedBookJSON(raw: string): { ok: true; book: BookSummary } | { ok: false; error: string } {
  try {
    const cleaned = raw
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '');
    const parsed = JSON.parse(cleaned) as Partial<BookSummary>;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Input must be a JSON object matching the Book Summary schema.' };
    }
    if (!parsed.title?.trim() || !parsed.author?.trim() || !parsed.coreThesis?.trim()) {
      return { ok: false, error: 'Missing required fields: title, author, or coreThesis.' };
    }
    if (!Array.isArray(parsed.pillars) || parsed.pillars.length === 0) {
      return { ok: false, error: 'Provide at least 1 pillar with points.' };
    }

    const tierNum = Number(parsed.tier);
    const tier: StaircaseTier =
      tierNum === 1 || tierNum === 2 || tierNum === 3 || tierNum === 4 || tierNum === 5 ? tierNum : 1;

    const pillars = parsed.pillars
      .filter((p) => p && typeof p.title === 'string' && Array.isArray(p.points))
      .map((p) => ({
        title: p.title.trim(),
        subtitle: typeof p.subtitle === 'string' ? p.subtitle.trim() : undefined,
        points: p.points
          .filter((pt) => pt && typeof pt.lead === 'string' && typeof pt.detail === 'string')
          .map((pt) => ({ lead: pt.lead.trim(), detail: pt.detail.trim() })),
      }))
      .filter((p) => p.title && p.points.length > 0);

    if (pillars.length === 0) {
      return { ok: false, error: 'Each pillar needs a title and at least one { lead, detail } point.' };
    }

    const mentalModels = Array.isArray(parsed.mentalModels)
      ? parsed.mentalModels
          .filter((m) => m && typeof m.label === 'string' && typeof m.explanation === 'string')
          .map((m) => ({ label: m.label.trim(), explanation: m.explanation.trim() }))
      : [];

    const digestionChecklist = Array.isArray(parsed.digestionChecklist)
      ? parsed.digestionChecklist.filter((x): x is string => typeof x === 'string' && x.trim().length > 0).map((x) => x.trim())
      : undefined;

    const masteryQuiz = Array.isArray(parsed.masteryQuiz)
      ? parsed.masteryQuiz
          .filter(
            (q) =>
              q &&
              typeof q.scenario === 'string' &&
              Array.isArray(q.options) &&
              q.options.length >= 2 &&
              typeof q.correctIndex === 'number' &&
              q.correctIndex >= 0 &&
              q.correctIndex < q.options.length,
          )
          .map((q, idx) => ({
            id: typeof q.id === 'string' && q.id.trim() ? q.id.trim() : `imp-q-${idx + 1}`,
            scenario: q.scenario.trim(),
            options: q.options.map((o) => String(o).trim()),
            correctIndex: q.correctIndex,
            explanation: typeof q.explanation === 'string' ? q.explanation.trim() : 'Matches the book’s core mental model.',
          }))
      : undefined;

    const exec = parsed.execution;
    const book: BookSummary = {
      id: `user-book-${Date.now()}`,
      tier,
      orderInTier: 99,
      title: parsed.title.trim(),
      author: parsed.author.trim(),
      category: parsed.category?.trim() || 'Personal Library',
      sourceType: 'user-built',
      readTimeMin: Math.max(3, Math.min(20, Number(parsed.readTimeMin) || 6)),
      coreThesis: parsed.coreThesis.trim(),
      pillars,
      mentalModels:
        mentalModels.length > 0
          ? mentalModels
          : [{ label: 'Core Principle', explanation: parsed.coreThesis.trim() }],
      execution: {
        floor5Min: exec?.floor5Min?.trim() || 'Spend 5 minutes applying Pillar 1 to your current day.',
        flow15Min: exec?.flow15Min?.trim() || 'Spend 15 minutes teaching back the core framework in writing.',
        notToDo: exec?.notToDo?.trim() || 'Do not read passively without picking one concrete behavioral shift.',
        teachBackPrompt: exec?.teachBackPrompt?.trim() || `What single idea from ${parsed.title.trim()} will change your next 24 hours?`,
      },
      bottomLineDelta: parsed.bottomLineDelta?.trim() || 'Added to your personal Human Upgrade Staircase.',
      digestionChecklist: digestionChecklist && digestionChecklist.length > 0 ? digestionChecklist : undefined,
      masteryQuiz: masteryQuiz && masteryQuiz.length > 0 ? masteryQuiz : undefined,
    };

    return { ok: true, book };
  } catch {
    return { ok: false, error: 'Could not parse JSON. Paste valid JSON generated from the Summary Builder prompt.' };
  }
}
