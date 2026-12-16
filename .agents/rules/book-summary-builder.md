# Book Summary Builder & Knowledge Staircase Rules

Project-scoped specification for distilling books into Memory Atlas's standardized, high-retention, action-first summary architecture. Load and follow these rules whenever summarizing a book, adding a PDF to `reference/`, or expanding the Knowledge Staircase in `src/data/bookVault.ts`.

---

## 1. The 6-Part Summary Construction Standard

Every book summary—whether written in Markdown or stored as a `BookSummary` record in `src/data/bookVault.ts`—MUST follow this exact 6-part architecture so the learner digests ~70% of the book's operational value in 5–8 minutes and immediately converts insight into action:

1. **Source Framing & Tier Placement**
   - Identify exact title, author, Staircase Tier (`1`–`5`), domain category, estimated digest time (`5–8 min`), and honest provenance badge:
     - `decoded-local`: Distilled directly from a file in gitignored `reference/extracted/`.
     - `curated-briefing`: Conceptual synthesis of a published book's established frameworks (never invent page numbers or fabricate verbatim quotes).
     - `user-built`: Authored or imported directly by the learner inside Memory Atlas.
2. **Irreducible Core Thesis (1–2 sentences)**
   - Name the single central shift the book argues for. Zero vague praise or marketing copy.
3. **3 to 4 Structured Thematic Pillars**
   - Group the book's actual mechanics into 3–4 logical pillars (never a flat 20-bullet dump).
   - Each pillar holds **3–5 sharp takeaways**, strictly formatted as:
     - **`Principle Label`**: Concrete mechanism + vivid metaphor, real example, or numerical rule (e.g., `64,000 words ÷ 200 WPM = 45 min/day`).
4. **Signature Mental Models & Equations (2–4 items)**
   - Extract the book's stickiest mental equations, contrasts, or filters (e.g., `Information + Emotion = Long-Term Memory`, `Thermostat vs. Thermometer`, `Hell Yes or No`).
5. **Anti-Shelf-Help Execution Protocol (Mandatory)**
   - Every book must ship with four low-friction conversion levers so knowledge becomes behavior without burnout:
     - **5-Min Floor Action**: Smallest possible rep usable on a tired/busy day.
     - **15-Min Flow Action**: Deeper applied exercise for normal-energy sessions.
     - **Not-To-Do Guardrail**: Specific comfort loop or anti-pattern to block.
     - **Active Teach-Back Prompt**: A one-sentence recall question stored in IndexedDB.
6. **Bottom-Line Delta (Cross-Book Staircase Positioning)**
   - Explicitly explain what is *distinct* in this book compared to earlier rungs on the staircase, neutralizing familiarity bias (*"I already know this"*).
7. **2-Stage Digestion Gate (Earned Progression)**
   - Reading the summary = *eating* the book. Unlocking the next rung requires *digesting* it via:
     - **Real-Life Digestion Checklist (`digestionChecklist`)**: 3 observable, real-world life actions completed outside the app (concrete enough to answer honestly Yes/No).
     - **Applied Scenario Mastery Quiz (`masteryQuiz`)**: 3 situational questions framed around *someone else's real-life dilemma* (never rote trivia). Each question has 3 realistic choices (`options`), `correctIndex`, and a crisp `explanation` reinforcing the book's mental model. Passing `3/3` + completing all `3/3` checklist actions automatically marks the book **DIGESTED** and unlocks the next Staircase rung.

---

## 2. The 5-Tier Human Upgrade Staircase

Books are sequenced intentionally as an ascending architectural staircase—never dumped as an unsorted reading list:

| Tier | Name | Objective | Core Domains |
| :--- | :--- | :--- | :--- |
| **Tier 1** | **Mindset & Brain OS** | Rewire identity, learning mechanics, ego resistance, and attention | Cognitive science, growth mindset, overcoming resistance |
| **Tier 2** | **Execution & Time Systems** | Convert insight into automatic daily habits and protected deep work | Habit architecture, monotasking, priority management |
| **Tier 3** | **Financial Literacy & Leverage** | Build calm money psychology, compounding wealth, and asymmetric skills | Personal finance, index/value investing, leverage |
| **Tier 4** | **Business & Creation** | Move from solo technician to builder of durable products, offers, and systems | Entrepreneurship, offer design, strategy, validated learning |
| **Tier 5** | **Health, Longevity & Systems Mastery** | Protect biological hardware and sharpen master-level decision making | Sleep science, Medicine 3.0 longevity, cognitive bias, systems thinking |

---

## 3. Workflow When Adding a New Book from `reference/`

1. Keep raw PDFs and extracted text strictly inside gitignored `reference/`—never commit copyrighted source texts.
2. Extract or inspect the table of contents and core chapters (never stuff entire 500-page books wholesale into context when targeted chapter extraction works).
3. Draft the summary strictly adhering to the **6-Part Summary Construction Standard** above.
4. Add the structured `BookSummary` entry to `src/data/bookVault.ts` (or output valid JSON matching the `BookSummary` interface in `src/types/atlas.ts` so the user can one-click import it inside the app's Summary Builder).
5. Preserve epistemic honesty: only cite page numbers when verified directly from an extracted file in `reference/extracted/`.

---

## 4. `BookSummary` Schema Contract (`src/types/atlas.ts`)

```ts
export type StaircaseTier = 1 | 2 | 3 | 4 | 5;

export interface BookPillarPoint {
  lead: string;       // Crisp principle label (3-7 words)
  detail: string;     // Concrete mechanism, number, or metaphor (1-2 sentences)
}

export interface BookPillar {
  title: string;      // Pillar heading (e.g. "1. Learning Mechanics")
  subtitle?: string;  // Optional scope or page range (verified only)
  points: BookPillarPoint[];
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
}
```
