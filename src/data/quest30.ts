import type { RouteId } from '../types/atlas';

export interface QuestDay {
  day: number;
  partNumber: number;
  partName: string;
  title: string;
  durationMin: number;
  coreFormula: string;
  summary: string;
  keyPoints: string[];
  actionPrompt: string;
  linkedRoute: RouteId;
  linkedLabel: string;
  sourceTag: string;
}

export const SUPERBRAIN_30_DAYS: QuestDay[] = [
  // PART I: FUNDAMENTALS (Days 1-5)
  {
    day: 1,
    partNumber: 1,
    partName: 'Part I · Fundamentals',
    title: 'M.O.M. & The F.A.S.T.E.R. Protocol',
    durationMin: 12,
    coreFormula: 'M.O.M. = Motivation · Observation · Mechanics | F.A.S.T.E.R.',
    summary:
      'Most memory lapses are not retention failures—they are attention failures. Re-ignite your trained memory by locking in Motivation, Observation, Mechanics, and the six-step F.A.S.T.E.R. cycle (Forget, Act, State, Teach, Enter, Review).',
    keyPoints: [
      'Forget temporarily: what you think you know, what is not urgent, and your perceived limits.',
      'Act & State: learning is active creation, and information + emotion becomes long-term memory.',
      'Teach, Enter, Review: schedule 15 min daily, teach back what you learn, and review before starting the next session.',
    ],
    actionPrompt: 'Write your #1 personal reason ("why") for rebuilding your Superbrain over the next 30 days:',
    linkedRoute: 'chain-theater',
    linkedLabel: 'Test M.O.M. in Chain Theater',
    sourceTag: 'Superbrain Day 1 · Limitless Ch. 4 & 13',
  },
  {
    day: 2,
    partNumber: 1,
    partName: 'Part I · Fundamentals',
    title: 'The Sun Is Up — Sun List Pegs & 7 Lies',
    durationMin: 14,
    coreFormula: 'Sun List (1–10 Visual Pegs) + Busting L.I.E.s',
    summary:
      'There is no such thing as a good or bad memory—only a trained or untrained memory. Dismantle the 7 Lies of Learning (starting with fixed intelligence) and lock in the 10 permanent Sun List pegs.',
    keyPoints: [
      '1 Sun, 2 Socks, 3 Traffic Light, 4 Car, 5 Star, 6 Soda, 7 Rainbow, 8 Octopus, 9 Cat, 10 Toes.',
      'L.I.E. = Limited Idea Entertained: intelligence is neuroplastic, and mistakes are feedback, never failure.',
      'Every peg acts as a pre-built mental hook you can attach any 10-point list to instantaneously.',
    ],
    actionPrompt: 'Which of the 7 Lies of Learning quietly crept back into your habits over the last year?',
    linkedRoute: 'body-sun',
    linkedLabel: 'Open Sun List 1–10 Drill',
    sourceTag: 'Superbrain Day 2 · Limitless Ch. 6',
  },
  {
    day: 3,
    partNumber: 1,
    partName: 'Part I · Fundamentals',
    title: 'The 10 Keys to Unlocking Your Superbrain',
    durationMin: 10,
    coreFormula: '10 Keys Biological & Environmental Stack',
    summary:
      'Memory mechanics run on biological hardware. Audit your 10 Keys today—from brain foods, hydration, and exercise to sleep, clean environment, killing ANTs, and daily new learning.',
    keyPoints: [
      'Your brain is ~80% water and consumes ~20% of your body’s energy despite being ~2% of mass.',
      'As your body moves, your brain grooves: short hourly movement bursts spike BDNF and focus.',
      'Consistency beats perfection—check off Small Simple Steps (S³) daily.',
    ],
    actionPrompt: 'Which 2 of the 10 Keys will give you the largest energy lift this week?',
    linkedRoute: 'habits',
    linkedLabel: 'Log Today’s 10 Keys Checklist',
    sourceTag: 'Superbrain Day 3 · Limitless Ch. 8',
  },
  {
    day: 4,
    partNumber: 1,
    partName: 'Part I · Fundamentals',
    title: 'Spaced Repetition & The Forgetting Curve',
    durationMin: 10,
    coreFormula: 'Review at expanding intervals: 1d → 3d → 7d → 21d',
    summary:
      'Rote cramming loses up to 85% of facts within 48 hours. Beat the Ebbinghaus forgetting curve by reviewing active cues right before you would naturally forget them.',
    keyPoints: [
      'Primacy & Recency: you remember beginnings and endings best—study in 20–25 min Pomodoro sprints.',
      'Active recall (pulling data out) strengthens synapses far more than passive re-reading.',
      'Pair spaced review with a brief 2-minute recap before opening any new module.',
    ],
    actionPrompt: 'Recall 3 items from yesterday’s 10 Keys or Sun List right now without peeking:',
    linkedRoute: 'vocab-numbers',
    linkedLabel: 'Run Spaced Repetition Queue',
    sourceTag: 'Superbrain Day 4 · Limitless Ch. 12',
  },
  {
    day: 5,
    partNumber: 1,
    partName: 'Part I · Fundamentals',
    title: 'Body Folders & The Top 10 Brain Foods',
    durationMin: 12,
    coreFormula: '10 Body Stations (Crown → Seat) + 10 Neuro-Foods',
    summary:
      'You never leave your body at home. Turn ten physical body stations—from the top of your head down to your seat—into permanent spatial file folders preloaded with Jim Kwik’s Top 10 Brain Foods.',
    keyPoints: [
      'Top of Head (Avocados), Nose (Blueberries), Mouth (Broccoli), Ears (Dark Chocolate), Throat (Eggs).',
      'Shoulders (Leafy Greens), Chest (Wild Salmon), Fingers (Turmeric), Belly (Walnuts), Seat (Water).',
      'Make every attachment absurd, oversized, moving, and sensory so it locks on the first pass.',
    ],
    actionPrompt: 'Close your eyes and walk from Top of Head down to Seat—which two food images popped sharpest?',
    linkedRoute: 'body-sun',
    linkedLabel: 'Launch Interactive Body Folders',
    sourceTag: 'Superbrain Day 5 · Limitless Ch. 8',
  },

  // PART II: LIFESTYLE & FOCUS (Days 6-9)
  {
    day: 6,
    partNumber: 2,
    partName: 'Part II · Lifestyle & Focus',
    title: 'Killing ANTs & Upgrading Your Self-Talk',
    durationMin: 10,
    coreFormula: 'Your brain is a supercomputer; self-talk is the program',
    summary:
      'Saying "I’m bad with names" programs your living supercomputer to miss the very next name you hear. Catch Automatic Negative Thoughts (ANTs) and rewrite them into active learning questions.',
    keyPoints: [
      'Whenever you hear an ANT ("I always forget this"), append "...yet" or ask "How can I learn this?"',
      'Ask the 3 Magic Questions on every study session: How can I use this? Why must I use this? When will I use this?',
      'Your imagination lights up the same neural circuits as lived reality—rehearse calm, vivid recall.',
    ],
    actionPrompt: 'Write one recurring ANT you caught recently and write its upgraded Superbrain replacement:',
    linkedRoute: 'habits',
    linkedLabel: 'Update Daily Mindset & Habits',
    sourceTag: 'Superbrain Part II · Jim Kwik Decoded',
  },
  {
    day: 7,
    partNumber: 2,
    partName: 'Part II · Lifestyle & Focus',
    title: 'Morning Routine, Sleep & Dream Recall (R.E.A.)',
    durationMin: 12,
    coreFormula: 'R.E.A. = Record · Eyes Closed · Affirm + First 30m Phone-Free',
    summary:
      'Sleep consolidates short-term recall into permanent memory, clears metabolic plaque, and fuels creative insight. Win the first hour of the day with a simple, repeatable brain-boosting morning sequence.',
    keyPoints: [
      'Keep your phone untouched for the first 30 minutes—protect your brain from reactive dopamine loops.',
      'Brush with your non-dominant hand to force fresh cross-hemisphere neural firing.',
      'Use R.E.A. upon waking: keep eyes closed, recall dream fragments, and record one line immediately.',
    ],
    actionPrompt: 'Define your 3 non-negotiable morning brain wins for tomorrow:',
    linkedRoute: 'habits',
    linkedLabel: 'Open Morning Routine & Dream Log',
    sourceTag: 'Limitless Ch. 9 · Jim Kwik Decoded',
  },
  {
    day: 8,
    partNumber: 2,
    partName: 'Part II · Lifestyle & Focus',
    title: 'Conquering the 4 Digital Supervillains',
    durationMin: 10,
    coreFormula: 'Deluge · Distraction · Dementia · Deduction',
    summary:
      'Modern screens quietly erode focus and recall through four traps: Digital Deluge (overload), Distraction (pings), Dementia (outsourcing memory), and Deduction (outsourcing thinking). Reclaim monotasking.',
    keyPoints: [
      'Schedule a dedicated Distraction Window so stray thoughts go onto a capture pad instead of breaking flow.',
      'Close Zeigarnik loops—unfinished nagging tasks drain background working memory.',
      'Memorize one phone number or key checklist without touching a device today to beat Digital Dementia.',
    ],
    actionPrompt: 'Which of the 4 Digital Supervillains steals the most focus from you, and what goes on your Not-To-Do list?',
    linkedRoute: 'habits',
    linkedLabel: 'Edit Your Not-To-Do List',
    sourceTag: 'Limitless Ch. 2 & 11',
  },
  {
    day: 9,
    partNumber: 2,
    partName: 'Part II · Lifestyle & Focus',
    title: 'Flow State & Your Brain Animal C.O.D.E.',
    durationMin: 15,
    coreFormula: 'Cheetah · Owl · Dolphin · Elephant (20-Question Assessment)',
    summary:
      'Discover your dominant Brain Animal from Limitless Expanded Edition to unlock custom reading, memory, and problem-solving tactics—then align your study environment for deep Flow.',
    keyPoints: [
      '4 Stages of Flow: Struggle → Relaxation → Flow → Consolidation.',
      '4 Enemies of Flow: Multitasking, Stress, Fear of Failure (perfectionism), Lack of Conviction.',
      'Take the complete 20-question Brain Animal C.O.D.E. quiz to tailor the rest of your 30-day refresher.',
    ],
    actionPrompt: 'After taking the C.O.D.E. assessment, note one learning tweak matched to your dominant animal:',
    linkedRoute: 'brain-code',
    linkedLabel: 'Take 20-Question Brain C.O.D.E. Quiz',
    sourceTag: 'Limitless Expanded Ch. 10 & 17',
  },

  // PART III: REMEMBERING LONG LISTS & STORY MODE (Days 10-14)
  {
    day: 10,
    partNumber: 3,
    partName: 'Part III · Lists & Story Mode',
    title: 'Chain Linking — The Fire Hydrant Classic',
    durationMin: 12,
    coreFormula: 'Link A → Action Verb → Link B (Forward & Backward)',
    summary:
      'Experience Jim Kwik’s famous Chapter 13 Fire Hydrant → Sign sequence inside the animated Story Conduit. See how linking 10 unrelated objects through exaggerated motion beats rote chanting every time.',
    keyPoints: [
      'Never stack items statically—make Item 1 smash, lift, balance, or explode into Item 2.',
      'Because every pair locks together bi-directionally, you can walk the list backward as smoothly as forward.',
      'Engage at least two senses (sound, color, weight, absurd scale) at every link.',
    ],
    actionPrompt: 'Run the Fire Hydrant recall test backward from Sign → Fire Hydrant—how many of 10 did you nail?',
    linkedRoute: 'chain-theater',
    linkedLabel: 'Launch Fire Hydrant Chain Theater',
    sourceTag: 'Superbrain Part III · Limitless Ch. 13',
  },
  {
    day: 11,
    partNumber: 3,
    partName: 'Part III · Lists & Story Mode',
    title: 'V.A.E.L. — Visualization, Association, Emotion, Location',
    durationMin: 12,
    coreFormula: 'New Data + Known Anchor + Emotion + Place',
    summary:
      'To memorize anything new, attach it consciously to something you already picture vividly. Build your first custom 6-to-10 item story chain using exaggerated scale, humor, and kinetic motion.',
    keyPoints: [
      'Visualization: your brain dreams in pictures, not sentences.',
      'Association: attach unfamiliar facts to everyday objects you instantly recognize.',
      'Emotion: adventurous, funny, or bizarre scenes release neurotransmitters that stamp long-term memory.',
    ],
    actionPrompt: 'Describe the wildest visual hook you invented today in Custom Story Builder:',
    linkedRoute: 'story-custom',
    linkedLabel: 'Build a Custom Story Chain',
    sourceTag: 'Limitless Ch. 13 · Superbrain Part III',
  },
  {
    day: 12,
    partNumber: 3,
    partName: 'Part III · Lists & Story Mode',
    title: 'Story Mode: Periodic Table Elements 1–10',
    durationMin: 15,
    coreFormula: 'Hydrogen (H) → Neon (Ne) · "The Rocket Launch" Campaign',
    summary:
      'Apply Chain Linking + Word Substitution to real science. Walk through Chapter 1 of Periodic Table Story Mode to memorize Elements 1–10 in exact atomic order with symbols and vivid scenes.',
    keyPoints: [
      'H (Hydrant) → He (Helium Balloons) → Li (Lithium Batteries) → Be (Beryllium Barrels) → B (Wooden Board).',
      'C (Carbon Diamond) → N (Nitrogen Knight) → O (Oxygen Ox) → F (Fluorine Toothpaste) → Ne (Neon Sign).',
      'Notice the secret: Jim Kwik’s Fire Hydrant story secretly encodes the exact first 10 elements of the Periodic Table!',
    ],
    actionPrompt: 'Recite Elements 1–10 with their symbols (H, He, Li, Be, B, C, N, O, F, Ne) from the rocket launch scene:',
    linkedRoute: 'story-periodic',
    linkedLabel: 'Play Periodic Table Story Ch. 1',
    sourceTag: 'Superbrain Application · Story Mode',
  },
  {
    day: 13,
    partNumber: 3,
    partName: 'Part III · Lists & Story Mode',
    title: 'Story Mode: Multiplication Peg Mastery',
    durationMin: 14,
    coreFormula: 'Visual Number Characters × Phonetic Answer Lock',
    summary:
      'Replace boring elementary chanting ("7 times 8 is 56...") with vivid character interactions. When a Boomerang (7) slices a Snowman (8) and shoots out a Leash (56), the answer fires instantaneously.',
    keyPoints: [
      'Every multiplier 2–12 becomes a vivid physical character (6 = Elephant Trunk, 7 = Boomerang, 8 = Snowman).',
      'Products lock using Major System phonetic images (42 = Rhino, 56 = Leash, 64 = Chair, 72 = Can).',
      'Drill the hardest 12 facts first in Speed Recall mode after watching the animated Story Scenes.',
    ],
    actionPrompt: 'Which multiplication fact used to make you pause, and what story scene just locked it permanently?',
    linkedRoute: 'story-math',
    linkedLabel: 'Open Multiplication Story Mode',
    sourceTag: 'Story Mode · Superbrain Pegs',
  },
  {
    day: 14,
    partNumber: 3,
    partName: 'Part III · Lists & Story Mode',
    title: 'Mid-Point Synthesis — Forward & Backward Recall',
    durationMin: 12,
    coreFormula: 'Random 10-Word Challenge + Reverse Order Verification',
    summary:
      'Lock in Week 2 mechanics by generating a fresh 10-word sequence in Chain Theater, inventing your own 60-second movie, and proving recall both forward and in reverse.',
    keyPoints: [
      'Primacy & Recency bias fades when middle links carry bright emotional action.',
      'Reversing a chain tests whether your visual links are truly fused instead of memorized by rote rhythm.',
      'Celebrate progress, not perfection—speed rises automatically over your next 5 reps.',
    ],
    actionPrompt: 'Log your forward and backward score on today’s fresh 10-word random chain:',
    linkedRoute: 'chain-theater',
    linkedLabel: 'Start Random 10-Word Recall Test',
    sourceTag: 'Superbrain Part III · Limitless Ch. 13',
  },

  // PART IV: NAMES & FACES (Days 15-18)
  {
    day: 15,
    partNumber: 4,
    partName: 'Part IV · Names & Faces',
    title: 'The Baker/baker Paradox & True Attention',
    durationMin: 10,
    coreFormula: 'Convert Abstract Names → Tangible Visual Professions/Objects',
    summary:
      'People remember that someone is a baker far more easily than that their last name is Baker—because "a baker" connects to flour, hats, and warm bread. Learn to give every name concrete imagery.',
    keyPoints: [
      'Forgetting a name 5 seconds after shaking hands is an Observation (M.O.M.) leak, not bad genetics.',
      'Turn every name into a physical movie prop (Brooks → flowing stream, Sterling → shining silver coin).',
      'Focus completely on the other person during introductions instead of rehearsing what you will say next.',
    ],
    actionPrompt: 'Convert 3 names of friends or coworkers into vivid visual objects right now:',
    linkedRoute: 'names-faces',
    linkedLabel: 'Explore Names & Faces Gym',
    sourceTag: 'Superbrain Part IV · Limitless Ch. 13',
  },
  {
    day: 16,
    partNumber: 4,
    partName: 'Part IV · Names & Faces',
    title: 'The B.E. S.U.A.V.E. Name Protocol',
    durationMin: 12,
    coreFormula: 'Believe · Exercise · Say · Use · Ask · Visualize · End',
    summary:
      'Master Jim Kwik’s signature seven-letter social memory engine. Practice walking through Say, Use, Ask, Visualize, and End until name retention becomes automatic in real conversations.',
    keyPoints: [
      'B & E: Believe you remember names and Exercise the skill daily like a muscle.',
      'S, U, A: Say the name back immediately, Use it naturally 2–3 times, and Ask about its origin or spelling.',
      'V & E: Visualize a concrete image linked to a facial feature, and End the conversation using their name.',
    ],
    actionPrompt: 'Which single letter of B.E. S.U.A.V.E. do you usually skip in real life?',
    linkedRoute: 'names-faces',
    linkedLabel: 'Practice B.E. S.U.A.V.E. Walkthrough',
    sourceTag: 'Superbrain Part IV · Limitless Ch. 13',
  },
  {
    day: 17,
    partNumber: 4,
    partName: 'Part IV · Names & Faces',
    title: 'Facial Feature Anchoring & Action Hooks',
    durationMin: 12,
    coreFormula: 'Spot #1 Prominent Facial Feature + Glue Name Image On It',
    summary:
      'A visual name image floats away unless anchored directly onto the face. Train your eye to pick the first feature you naturally notice—glasses, smile, eyebrows, jawline—and attach the name image right onto it.',
    keyPoints: [
      'Pick a permanent or striking feature (eyes, smile, hair wave, frames) rather than changeable clothing.',
      'Animate the interaction: streams flowing out of Elena’s glasses frames stick ten times better than a caption.',
      'Add 2 real people you met recently into your private Names & Faces Gym deck.',
    ],
    actionPrompt: 'Write down one real person you want to lock into memory today (feature + visual hook):',
    linkedRoute: 'names-faces',
    linkedLabel: 'Add & Drill Real Contacts',
    sourceTag: 'Superbrain Part IV',
  },
  {
    day: 18,
    partNumber: 4,
    partName: 'Part IV · Names & Faces',
    title: 'Group Name Recall Sprint',
    durationMin: 10,
    coreFormula: '6-Person Rapid Recall Verification',
    summary:
      'Simulate walking into a networking room or team workshop. Study all profiles once using B.E. S.U.A.V.E. hooks, then run the blind Face-to-Name quiz without hints.',
    keyPoints: [
      'Review every person’s face + name once right after leaving the room (Review in F.A.S.T.E.R.).',
      'If you miss a name, diagnose which M.O.M. gear slipped: Motivation, Observation, or Visual Hook.',
      'Notice how confident eye contact rises when you know names are locked in.',
    ],
    actionPrompt: 'How many of the 6 room profiles did you recall accurately on the blind test?',
    linkedRoute: 'names-faces',
    linkedLabel: 'Run Blind Group Recall Quiz',
    sourceTag: 'Superbrain Part IV',
  },

  // PART V: VOCABULARY, STUDY & LANGUAGES (Days 19-22)
  {
    day: 19,
    partNumber: 5,
    partName: 'Part V · Vocabulary & Study',
    title: 'Word Substitution — Abstract to Concrete',
    durationMin: 12,
    coreFormula: 'Unfamiliar Sound → Concrete Sound-Alike Image + Meaning Scene',
    summary:
      'Master Word Substitution from Limitless Chapter 13 to memorize technical jargon, biology terms, and advanced vocabulary in seconds—like Cytology ("towel with a G" thrown in a jail CELL) and Lenient ("leaning ant").',
    keyPoints: [
      'Break intimidating syllables into concrete everyday words you can instantly picture.',
      'Connect the sound-alike prop directly to the meaning through an emotional micro-story.',
      'Review your cards in the SM-2 spaced repetition queue so they move into long-term recall.',
    ],
    actionPrompt: 'Pick one unfamiliar technical or work term and craft a sound-alike substitution hook:',
    linkedRoute: 'vocab-numbers',
    linkedLabel: 'Open Word Substitution Deck',
    sourceTag: 'Superbrain Part V · Limitless Ch. 13',
  },
  {
    day: 20,
    partNumber: 5,
    partName: 'Part V · Vocabulary & Study',
    title: 'Foreign Language Hooks (French & Spanish)',
    durationMin: 14,
    coreFormula: 'Sound-Alike Prop + Gender Marker (Top Hat / Dress) + Spaced Review',
    summary:
      'Apply Word Substitution to Jim Kwik’s exact French and Spanish vocabulary drills (Très bien = tray bean, Escargot = S-car go, Aprender = a blender, Escuela = S-quail), then build hooks for 5 fresh Spanish words.',
    keyPoints: [
      'Stack your toolkit: pair Word Substitution with Baroque music and SM-2 spaced repetition.',
      'Encoding grammatical gender? Put a giant top hat on masculine nouns and a bright dress on feminine nouns.',
      'Try crafting your own hooks for Desventaja, Pelo, Bolso, Dinero, and Leer right in the Vocab Lab.',
    ],
    actionPrompt: 'Create your own visual substitution for "Dinero" (money) or "Bolso" (handbag):',
    linkedRoute: 'vocab-numbers',
    linkedLabel: 'Drill French & Spanish Substitutions',
    sourceTag: 'Limitless Ch. 13 · Superbrain Part V',
  },
  {
    day: 21,
    partNumber: 5,
    partName: 'Part V · Vocabulary & Study',
    title: 'H.E.A.R. Listening & T.I.P. Note-Taking',
    durationMin: 10,
    coreFormula: 'H.E.A.R. (Halt · Empathy · Anticipate · Review) + T.I.P.',
    summary:
      'Upgrade how you absorb talks, courses, and meetings using Chapter 12’s active study pillars: H.E.A.R. listening, T.I.P. note-taking (Think, Identify, Prioritize), Capture & Create notes, and alert posture.',
    keyPoints: [
      'H.E.A.R.: Halt distractions, step into Empathy with the speaker, Anticipate ideas, and Review/ask questions.',
      'T.I.P.: Think of your goal first, Identify only high-signal takeaways, Prioritize immediate actions.',
      'Posture changes state: sit upright, open your breathing, and never transcribe word-for-word passively.',
    ],
    actionPrompt: 'Apply Capture & Create to a recent podcast, article, or meeting—list 1 key capture and 1 action you created:',
    linkedRoute: 'habits',
    linkedLabel: 'Review Study & Focus Rituals',
    sourceTag: 'Limitless Ch. 12',
  },
  {
    day: 22,
    partNumber: 5,
    partName: 'Part V · Vocabulary & Study',
    title: 'Story Mode: Periodic Table Elements 11–20',
    durationMin: 15,
    coreFormula: 'Sodium (Na) → Calcium (Ca) · "The Electric Kitchen" Campaign',
    summary:
      'Expand your Periodic Table mastery into Chapter 2 (Elements 11–20: Na, Mg, Al, Si, P, S, Cl, Ar, K, Ca) by walking through an absurd electrified kitchen scene from Na-chos to Calcium milk.',
    keyPoints: [
      'Combine sound-alike Word Substitution (Na = salty Nachos, K = Potassium Pot-of-Bananas) with Chain Linking.',
      'Use Focus Isolation mode to dim distractions and lock each element’s atomic number and symbol.',
      'Customize any scene hook with your own personal kitchen imagery to double retention.',
    ],
    actionPrompt: 'Test yourself on Elements 11–20—which symbol-to-element link (like Na or K) feels clearest now?',
    linkedRoute: 'story-periodic',
    linkedLabel: 'Play Periodic Table Story Ch. 2',
    sourceTag: 'Story Mode · Superbrain Application',
  },

  // PART VI: METHOD OF LOCI & SPEECHES (Days 23-26)
  {
    day: 23,
    partNumber: 6,
    partName: 'Part VI · Method of Loci',
    title: 'Simonides of Ceos & Your First 10-Station Room',
    durationMin: 14,
    coreFormula: 'Method of Loci = Familiar Space + Clockwise Landmarks',
    summary:
      'Revisit the 2,500-year-old Method of Loci. Because human brains evolved as spatial navigators, placing ideas onto 10 clockwise landmarks inside your home turns recall into a calm visual walk.',
    keyPoints: [
      'Choose a place you can picture with eyes closed—your living room, bedroom, or morning walking street.',
      'Move strictly clockwise without zigzagging so station 3 always naturally leads to station 4.',
      'Walk the preloaded 10-station Home Living Room Palace on the interactive Prussian blueprint.',
    ],
    actionPrompt: 'List the first 5 clockwise landmarks inside a real room in your own home:',
    linkedRoute: 'memory-palace',
    linkedLabel: 'Walk Interactive Memory Palace',
    sourceTag: 'Superbrain Part VI · Limitless Ch. 13',
  },
  {
    day: 24,
    partNumber: 6,
    partName: 'Part VI · Method of Loci',
    title: 'Drafting Your Own Custom Memory Palace',
    durationMin: 15,
    coreFormula: 'Custom Floorplan Coordinates + Vivid Landmark Anchors',
    summary:
      'Create a brand-new Memory Palace mapped directly to your own apartment, desk, or favorite route. Place numbered coordinate pins clockwise on the blueprint and assign distinct, unmistakable furniture.',
    keyPoints: [
      'Avoid vague identical stations ("wall 1, wall 2")—pick crisp objects: brass lamp, coffee grinder, bookshelf.',
      'Keep stations spaced cleanly apart so scenes never blur into one another.',
      'A 10-station room becomes a reusable mental filing cabinet for speeches, books, or study notes.',
    ],
    actionPrompt: 'Name the real physical space you mapped into the Memory Palace Studio today:',
    linkedRoute: 'memory-palace',
    linkedLabel: 'Create a Custom Palace Blueprint',
    sourceTag: 'Superbrain Part VI',
  },
  {
    day: 25,
    partNumber: 6,
    partName: 'Part VI · Method of Loci',
    title: 'Delivering a Speech Completely Without Notes',
    durationMin: 15,
    coreFormula: '10 Key Talking Points (Keywords, Not Paragraphs) → 10 Loci',
    summary:
      'Memorize an entire presentation naturally without sounding robotic. Reduce your talk to 6–10 crisp talking-point cues, pin each onto a station in your Palace, and rehearse via Blind Walkthrough mode.',
    keyPoints: [
      'Anchor keywords and vivid stories—never memorize dense paragraphs verbatim unless performing a script.',
      'Walking room-to-room lets you stay present with your audience instead of glancing down at slides.',
      'Practice speaking aloud while advancing clockwise through each station in Blind Recall mode.',
    ],
    actionPrompt: 'Outline 5 key talking points for a real talk, pitch, or book summary you want to remember:',
    linkedRoute: 'memory-palace',
    linkedLabel: 'Run Blind Speech Walkthrough',
    sourceTag: 'Superbrain Part VI · Limitless Ch. 13',
  },
  {
    day: 26,
    partNumber: 6,
    partName: 'Part VI · Method of Loci',
    title: 'Stacking Stories Inside Mind Locations',
    durationMin: 14,
    coreFormula: '10 Rooms × 10 Story Beats = 100+ Anchored Facts',
    summary:
      'Combine Part III (Chain Linking) with Part VI (Method of Loci). By dropping a 5-to-10 beat story chapter into a single room of your Memory Palace, you can hold whole books or the full Periodic Table cleanly.',
    keyPoints: [
      'Room 1 = Periodic Elements 1–10; Room 2 = Elements 11–20; Room 3 = Elements 21–30.',
      'If one chain link ever stalls, the room location gives you an immediate random-access entry point.',
      'Explore Chapter 3 of Periodic Table Story Mode (Elements 21–30: The Heavy Metal Forge).',
    ],
    actionPrompt: 'Which real-world multi-chapter subject do you want to map across rooms next?',
    linkedRoute: 'story-periodic',
    linkedLabel: 'Play Periodic Table Story Ch. 3',
    sourceTag: 'Superbrain Advanced Integration',
  },

  // PART VII: NUMBERS & MAJOR SYSTEM (Days 27-28)
  {
    day: 27,
    partNumber: 7,
    partName: 'Part VII · Numbers & Codes',
    title: 'The 0–9 Phonetic Major System Code',
    durationMin: 15,
    coreFormula: '0=S/Z · 1=T/D · 2=N · 3=M · 4=R · 5=L · 6=J/Sh/Ch · 7=K/G · 8=F/V · 9=P/B',
    summary:
      'Numbers are abstract and slippery—until every digit maps to a consonant sound. Learn the timeless 0–9 Phonetic Number Code so any pair of digits turns instantly into a vivid physical object.',
    keyPoints: [
      'Vowels (A, E, I, O, U) and H, W, Y act as free glue—only consonant sounds encode digits.',
      'Shape triggers: t=1 stroke, n=2 strokes, m=3 strokes, fouR=4, 5-finger L=5, 6≈J, 7+7=K, cursive f=8, 9≈P/b.',
      'Practice decoding 2-digit pegs (e.g., 42 = Rhino, 56 = Leash, 74 = Car, 97 = Book) in the Number Lab.',
    ],
    actionPrompt: 'Encode your birth year or favorite 4-digit number into 2 vivid Major System images:',
    linkedRoute: 'vocab-numbers',
    linkedLabel: 'Open Major System Number Lab',
    sourceTag: 'Superbrain Part VII',
  },
  {
    day: 28,
    partNumber: 7,
    partName: 'Part VII · Numbers & Codes',
    title: 'Phone Numbers, Historical Dates & Atomic Numbers',
    durationMin: 14,
    coreFormula: 'Chunk Digits in Pairs → Convert to Words → Chain or Place in Loci',
    summary:
      'Defeat Digital Dementia permanently. Chunk 6-to-10 digit phone numbers, key dates, or atomic numbers into Major System word pairs and chain them into a 10-second mental movie.',
    keyPoints: [
      'Example: 1492 (14 Tire + 92 Bone) — Columbus sails on a giant floating Tire rowing with a mammoth Bone.',
      'Memorize one real phone number of someone close to you using the live Digit-to-Image Encoder.',
      'Run the timed 6-digit and 8-digit sequence drill in Major Numbers Lab.',
    ],
    actionPrompt: 'Write the 6+ digit number (or historical date) you locked in today and its phonetic story:',
    linkedRoute: 'vocab-numbers',
    linkedLabel: 'Run Timed Number Sequence Drill',
    sourceTag: 'Superbrain Part VII · Limitless Ch. 2',
  },

  // PART VIII: SPEED READING & LIFELONG INTEGRATION (Days 29-30)
  {
    day: 29,
    partNumber: 8,
    partName: 'Part VIII · Speed Reading & Mastery',
    title: 'Visual Pacer & The 4-3-2-1 Speed Drill',
    durationMin: 15,
    coreFormula: 'Eliminate Regression & Subvocalization → 4m → 3m → 2m → 1m Sprint',
    summary:
      'Unlock Chapter 14’s full Speed Reading protocol. Measure your baseline WPM, activate the animated Visual Pacer so your eyes never back-skip, and stretch your reading muscle with the 4-3-2-1 drill.',
    keyPoints: [
      '3 Hurdles: Regression (back-skipping), Outdated grade-school habits, and Subvocalization (inner reading voice).',
      'Above ~300–350 WPM, inner talking drops away and reading shifts into vivid mental imagery.',
      'Highway effect: pushing 2×–3× faster makes your new comfortable comprehension speed jump effortlessly.',
    ],
    actionPrompt: 'Log your Baseline WPM vs. Post-Pacer WPM from today’s Speed Reading Studio session:',
    linkedRoute: 'speed-reading',
    linkedLabel: 'Launch Speed Reading Studio',
    sourceTag: 'Superbrain Bonus · Limitless Ch. 14',
  },
  {
    day: 30,
    partNumber: 8,
    partName: 'Part VIII · Speed Reading & Mastery',
    title: 'Your Forever Daily Superbrain Protocol',
    durationMin: 15,
    coreFormula: '15 Min Daily = 10 Keys Check + 1 Story/Loci Rep + 1 Reading Sprint',
    summary:
      'Graduation is day one of lifelong mastery. You have moved through all 8 parts of Superbrain and Limitless—now lock in a sustainable 15-minute daily continuation rhythm using the 13-Day Kwik Start & Practice Gyms.',
    keyPoints: [
      '4 Levels of Competence: Unconscious Incompetence → Conscious Incompetence → Conscious Competence → Unconscious Competence.',
      'Your brain stays sharp as a muscle only through steady small daily reps, not occasional marathons.',
      'Export a JSON backup of your Memory Palaces, custom stories, and streaks anytime from the sidebar.',
    ],
    actionPrompt: 'Write your personal daily 15-minute Superbrain maintenance commitment (time of day + favorite drills):',
    linkedRoute: 'habits',
    linkedLabel: 'Review 13-Day Kwik Start & Graduation',
    sourceTag: 'Superbrain Day 30 · Limitless 13-Day Plan',
  },
];

export const KWIK_START_13_DAYS = [
  { day: 1, title: 'Learn F.A.S.T.E.R.', focus: 'Apply Forget, Act, State, Teach, Enter, Review to one study block.' },
  { day: 2, title: 'Kill Your ANTs', focus: 'Catch Automatic Negative Thoughts and L.I.E.s; ask "How can I learn this?"' },
  { day: 3, title: 'Question Your Questions', focus: 'Notice your dominant subconscious question and replace it with an empowering one.' },
  { day: 4, title: 'Imagine What You Want Most', focus: 'Contrast the cost of inaction against vivid advantages of daily mastery.' },
  { day: 5, title: 'Consider Your Purpose', focus: 'Name who benefits when you show up at 100% cognitive sharpness.' },
  { day: 6, title: 'Start One New Healthy Habit', focus: 'Use Small Simple Steps (S³) to anchor one habit into your morning routine.' },
  { day: 7, title: 'Give Your Brain Energy', focus: 'Eat 2+ Top 10 Brain Foods and hydrate deeply all day.' },
  { day: 8, title: 'Optimize Your Study (H.E.A.R.)', focus: 'Practice Halt, Empathy, Anticipate, Review on one talk or lesson.' },
  { day: 9, title: 'Always Remember M.O.M.', focus: 'Audit Motivation, Observation, and Mechanics when meeting someone new.' },
  { day: 10, title: 'Embrace Daily Reading', focus: 'Schedule 10–15 minutes of visual-pacer reading directly on your calendar.' },
  { day: 11, title: 'Augment Thinking Wisely', focus: 'Use AI as a recall coach ("Quiz me on...") without outsourcing your thinking.' },
  { day: 12, title: 'Increase Learning Agility', focus: 'Compartmentalize notes cleanly when studying multiple books in parallel.' },
  { day: 13, title: 'Read & Learn by Brain C.O.D.E.', focus: 'Align your study rhythm to your Cheetah, Owl, Dolphin, or Elephant profile.' },
];
