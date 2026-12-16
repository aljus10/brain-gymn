import type { BookSummary } from '../types/atlas';

export const BOOKS_TIERS_1_TO_2: BookSummary[] = [
  // =========================================================================
  // TIER 1: MINDSET & COGNITIVE OPERATING SYSTEM
  // =========================================================================
  {
    id: 'limitless-expanded',
    tier: 1,
    orderInTier: 1,
    title: 'Limitless (Expanded Edition)',
    author: 'Jim Kwik',
    category: 'Brain OS & Accelerated Learning',
    sourceType: 'decoded-local',
    readTimeMin: 7,
    coreThesis:
      'Your brain is not fixed hardware—sustainable cognitive upgrade requires aligning Mindset (beliefs), Motivation (purpose + energy + small steps), and Methods (focus, memory, speed reading, thinking).',
    pillars: [
      {
        title: '1. Mindset & Breaking the 7 Lies of Learning',
        subtitle: 'Chapters 4–7',
        points: [
          {
            lead: 'Neuroplasticity overrides fixed intelligence',
            detail: 'Your brain rewires across your entire lifespan; treating memory or IQ like your shoe size is an inherited myth, not biology.',
          },
          {
            lead: 'Defend against the 4 Digital Supervillains',
            detail: 'Digital Deluge (overload), Digital Distraction (fragmented attention), Digital Dementia (outsourcing memory to devices), and Digital Deduction (outsourcing critical thinking).',
          },
          {
            lead: 'F.A.S.T.E.R. learning loop',
            detail: 'Forget temporarily (empty cup), Act (active creation), State (control emotion/energy), Teach (learn to explain), Enter (calendar it), Review (spaced recall).',
          },
        ],
      },
      {
        title: '2. Motivation = Purpose × Energy × S3',
        subtitle: 'Chapters 8–10',
        points: [
          {
            lead: 'Biological energy drives mental consistency',
            detail: 'Install the 10 Keys to Brain Energy—top 10 brain foods, killing ANTs, daily exercise, nutrients, positive peers, clean environment, sleep, brain protection, new learning, and stress control.',
          },
          {
            lead: 'Small Simple Steps (S3) beat willpower',
            detail: 'Shrink the opening action until resistance cannot argue with it—one page, one recall rep, one morning routine trigger.',
          },
          {
            lead: 'Morning Routine & Flow architecture',
            detail: 'Combine dream recall (R.E.A.), hydration, making your bed, brain tea/food, and a daily Not-To-Do list to protect your flow state.',
          },
        ],
      },
      {
        title: '3. Core Methods: Focus, Memory & Speed Reading',
        subtitle: 'Chapters 11–14',
        points: [
          {
            lead: 'M.O.M. + spatial encoding',
            detail: 'Every memory skill rests on Motivation, Observation, and Mechanics—executed through Chain Linking, Method of Loci (Memory Palace), Word Substitution, and B.E. S.U.A.V.E. for names.',
          },
          {
            lead: 'Kill the 3 speed-reading brakes',
            detail: 'Use a visual pacer to stop regression, widen peripheral chunking, and count softly to break subvocalization—then expand speed with the 4-3-2-1 Highway Effect drill.',
          },
          {
            lead: 'Brain Animal C.O.D.E. personalization',
            detail: 'Identify your dominant cognitive style (Cheetah, Owl, Dolphin, Elephant) to tailor how you read, remember, and solve problems.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Limitless Model = 3 Ms', explanation: 'Mindset (What) + Motivation (Why) + Methods (How); removing any single M stalls progress.' },
      { label: 'Motivation = P × E × S3', explanation: 'Purpose times Energy times Small Simple Steps—when stuck, check which factor hit zero.' },
      { label: 'Information × Emotion = Long-Term Memory', explanation: 'Flat facts decay fast; attaching vivid emotion, absurdity, and motion locks recall.' },
    ],
    execution: {
      floor5Min: 'Run today’s active 30-Day Refresher briefing in Memory Atlas and complete 1 quick recall rep.',
      flow15Min: 'Walk a 5-station Memory Palace blind, then run one 3-minute Visual Pacer session at +40 WPM above your base rate.',
      notToDo: 'Never outsource every basic fact (names, short lists, phone numbers) straight to your phone—exercise your biological memory first.',
      teachBackPrompt: 'Which of the 3 Ms (Mindset, Motivation, or Method) is your real bottleneck right now—and what single S3 step fixes it today?',
    },
    bottomLineDelta:
      'Your master cognitive manual: whereas Jim Kwik Decoded gives the mindset punchlines, Limitless supplies the full technical toolbox (Method of Loci, B.E. S.U.A.V.E., 4-3-2-1 pacing, and C.O.D.E.) already wired into Memory Atlas.',
  },
  {
    id: 'jim-kwik-decoded',
    tier: 1,
    orderInTier: 2,
    title: 'Jim Kwik Decoded',
    author: 'Success Decoded',
    category: 'Mindset & Daily Focus Digest',
    sourceType: 'decoded-local',
    readTimeMin: 5,
    coreThesis:
      'Common sense is not common practice—knowledge only becomes power when scheduled, monotasked, and protected by a longer Not-To-Do list than your To-Do list.',
    pillars: [
      {
        title: '1. Learning & Cognitive Agency',
        subtitle: 'pp. 6–18',
        points: [
          {
            lead: 'Applied knowledge over "shelf-help"',
            detail: 'Buying books or attending talks earns zero points until behavior changes; knowledge is only potential power.',
          },
          {
            lead: 'Memory, focus & creativity are verbs',
            detail: 'You do not "have" or "lack" memory, focus, or energy—they are processes you execute with repeatable strategies.',
          },
          {
            lead: 'Speed pulls focus forward',
            detail: 'Reading too slowly leaves spare bandwidth for distraction (neighborhood driving vs. race-car focus). A visual pacer boosts speed 25–50%.',
          },
          {
            lead: 'Imagination is literal to the brain',
            detail: 'The same neural circuits fire when vividly imagining fear or complaining as when living it—rehearse capability, not anxiety.',
          },
        ],
      },
      {
        title: '2. High-Leverage Daily Habits',
        subtitle: 'pp. 19–25',
        points: [
          {
            lead: 'One book a week via calendar math',
            detail: 'An average ~64,000-word book at 200 WPM takes ~320 minutes (~45 min/day). Start by blocking 15 alert minutes on your calendar.',
          },
          {
            lead: 'No phone for the first hour',
            detail: 'Morning notifications hijack your suggestible waking state and train reactive firefighting ("other people’s agendas for your life").',
          },
          {
            lead: 'Sleep, hydration & journaling',
            detail: 'Sleep consolidates memory, clears aging plaque, and sparks dream breakthroughs; hydration feeds focus and mood; journaling builds genius.',
          },
        ],
      },
      {
        title: '3. Personal Development & Identity',
        subtitle: 'pp. 26–35',
        points: [
          {
            lead: 'Monotasking beats multitasking',
            detail: 'Anchor the present moment by asking: "What is the best use of this moment?" Past/future rumination drains active energy.',
          },
          {
            lead: 'Consistency compounds where persistence fades',
            detail: '50% of success is showing up. Showing up 1% better daily compounds exponentially so you keep what you build.',
          },
          {
            lead: 'The two most powerful words: "I am"',
            detail: 'Your brain eavesdrops on your self-talk as an unconscious command; whatever follows "I am..." sets your performance ceiling.',
          },
          {
            lead: 'Change beliefs via proof (Bannister effect)',
            detail: 'Roger Bannister pictured 3:59 before running the sub-4-minute mile—"You’ll see it when you believe it."',
          },
        ],
      },
      {
        title: '4. Priority & Time Management',
        subtitle: 'pp. 36–40',
        points: [
          {
            lead: 'Priority management over time management',
            detail: 'You can do anything, not everything. Schedule your core priorities first, then enjoy freedom inside that structure.',
          },
          {
            lead: 'Keep a bigger Not-To-Do list',
            detail: 'Use a strict "Hell yes or hell no" filter; overcommitting—especially when tired—starves what makes you feel alive.',
          },
          {
            lead: 'Grow-givers vs. burned-out martyrs',
            detail: 'Self-care is not selfish; fill your own cup first so you have reserves to give sustainably.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Thermostat vs. Thermometer', explanation: 'A thermometer reacts to the room’s temperature; a thermostat sets the standard before the day begins.' },
      { label: 'Hell Yes or Hell No', explanation: 'Binary priority filter that keeps your Not-To-Do list longer than your To-Do list.' },
      { label: 'Consistency vs. Persistence', explanation: 'Persistence gets you there in bursts; daily consistency lets you keep the gains.' },
    ],
    execution: {
      floor5Min: 'Write 2 Not-To-Dos for today in the Habits tab and put your phone out of reach for the first 30 minutes tomorrow morning.',
      flow15Min: 'Run the 3-minute "I am..." identity audit on paper, highlight any limiting statements, and block one 15-minute reading slot in your calendar.',
      notToDo: 'Never check notifications, messages, or feeds right after waking up.',
      teachBackPrompt: 'Where are you currently acting like a thermometer (reacting) instead of a thermostat (setting the day)?',
    },
    bottomLineDelta:
      'A 10-minute mindset pocket-companion to Limitless—strips away length to deliver punchy behavioral switches around mornings, Not-To-Do filters, and identity self-talk.',
  },
  {
    id: 'mindset-dweck',
    tier: 1,
    orderInTier: 3,
    title: 'Mindset: The New Psychology of Success',
    author: 'Carol S. Dweck',
    category: 'Identity & Ego Deconstruction',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'People with a Fixed Mindset treat every task as a referendum on their innate worth—avoiding messy reps to protect ego—while a Growth Mindset treats ability as trainable through strategy and feedback.',
    pillars: [
      {
        title: '1. Why "Being Smart" Creates Fragile Avoidance',
        points: [
          {
            lead: 'Fixed mindset equates effort with inadequacy',
            detail: 'If you believe talent is static, needing practice or scoring low feels like proof you aren’t smart—so your ego prefers not trying over trying and looking ordinary.',
          },
          {
            lead: 'Potential becomes a hiding place',
            detail: 'Holding onto "I could do this easily if I tried" protects pride while guaranteeing stagnation; untested potential never compounds.',
          },
          {
            lead: 'Praise process, not labels',
            detail: 'Praising yourself for "being smart" builds fragility; praising strategy, reps, and honesty under difficulty builds resilience.',
          },
        ],
      },
      {
        title: '2. The Power of "Not Yet"',
        points: [
          {
            lead: 'Failure is data, not an identity',
            detail: 'In a fixed mindset, "I failed" becomes "I am a failure." In a growth mindset, a bad score simply reveals which link in the process needs adjustment.',
          },
          {
            lead: 'Challenge is the stimulus for myelin',
            detail: 'Tasks that feel slightly awkward or humbling are the exact zone where neural circuits thicken and upgrade.',
          },
          {
            lead: 'True growth mindset ≠ empty effort',
            detail: 'Blindly repeating a broken approach isn’t growth; real growth combines effort with new strategies, honest tracking, and input from mentors.',
          },
        ],
      },
      {
        title: '3. Spotting Your Fixed-Mindset Trigger',
        points: [
          {
            lead: 'Everyone carries both mindsets',
            detail: 'You are not permanently "growth" or "fixed"—specific triggers (criticism, comparison, starting a skill from scratch) activate your fixed-mindset persona.',
          },
          {
            lead: 'Name the defensive voice',
            detail: 'Give the ego-protecting voice a label so when it says "skip today, you already know this," you recognize it as defense rather than truth.',
          },
          {
            lead: 'Shift from proving to improving',
            detail: 'Enter every study or work block asking "What will I calibrate today?" instead of "Will I look competent today?"',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Proving vs. Improving', explanation: 'Fixed mindset audits your worth; growth mindset audits your process.' },
      { label: 'The "Not Yet" Reframe', explanation: 'Replaces permanent self-verdicts ("I’m bad at recall") with a trajectory ("I haven’t drilled this chain yet").' },
      { label: 'Ugly Rep Calibration', explanation: 'Early clumsy reps are the entry fee of mastery, never an indictment of potential.' },
    ],
    execution: {
      floor5Min: 'Do one deliberately imperfect drill (e.g., Chain Theater or Math Sprint) and log the real score without retrying to hide a low first attempt.',
      flow15Min: 'Write down 3 areas where "I already know I can do this" has stopped you from executing, then pick the smallest observable rep for one of them.',
      notToDo: 'Never skip a beginner-level rep just because your ego feels you are "above" basic drills.',
      teachBackPrompt: 'When your ego resists starting a small daily rep, what exact fixed-mindset fear is it protecting?',
    },
    bottomLineDelta:
      'Directly diagnoses the exact ego trap you identified—why smart, capable learners hide behind unspent potential and skip basic reps.',
  },
  {
    id: 'war-of-art-pressfield',
    tier: 1,
    orderInTier: 4,
    title: 'The War of Art',
    author: 'Steven Pressfield',
    category: 'Overcoming Resistance & Pro Craft',
    sourceType: 'curated-briefing',
    readTimeMin: 5,
    coreThesis:
      'Between knowing what you should do and actually doing it stands an impersonal psychological force called Resistance—which is defeated not by inspiration, but by turning Pro and showing up on schedule.',
    pillars: [
      {
        title: '1. Know the Enemy: Resistance',
        points: [
          {
            lead: 'Resistance targets only what matters',
            detail: 'You never feel friction scrolling a feed or doing busywork; Resistance intensifies in direct proportion to how much a task grows you.',
          },
          {
            lead: 'Rationalization is Resistance’s favorite mask',
            detail: 'Resistance rarely shouts "be lazy"—it whispers smart-sounding excuses like "research more first," "tweak the system," or "wait until tomorrow when you’re fresh."',
          },
          {
            lead: 'Resistance is impersonal and universal',
            detail: 'Feeling dread before starting doesn’t mean something is wrong with you; it is the reliable compass needle pointing straight at meaningful work.',
          },
        ],
      },
      {
        title: '2. Amateur vs. Professional',
        points: [
          {
            lead: 'Amateurs wait for mood; Pros work on schedule',
            detail: 'A professional does not ask "Do I feel motivated today?" They sit down at the appointed hour regardless of mood.',
          },
          {
            lead: 'Pros play for the long game, not daily drama',
            detail: 'Amateurs over-identify with a single session’s glory or failure; Pros detach ego from today’s outcome and keep showing up tomorrow.',
          },
          {
            lead: 'Pros master technique and accept humble work',
            detail: 'No job is too small and no drill is beneath them—consistency of craft compounds invisibly into mastery.',
          },
        ],
      },
      {
        title: '3. Territory vs. Hierarchy',
        points: [
          {
            lead: 'Hierarchy seeks validation; Territory seeks the work',
            detail: 'Hierarchy obsesses over status, likes, and how others rank you. Territory is the private craft you return to daily because the work itself sustains you.',
          },
          {
            lead: 'Sitting down breaks the spell',
            detail: 'Resistance peaks in the 60 seconds before you begin; once your fingers touch the keyboard or the first rep starts, momentum takes over.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Resistance as a Compass', explanation: 'The stronger the subtle pull toward distraction, the more important the task you are avoiding.' },
      { label: 'Amateur vs. Pro', explanation: 'Amateur = waits for feelings; Pro = keeps appointments with the craft.' },
      { label: 'Territory over Hierarchy', explanation: 'Build private daily mastery instead of performing for external applause.' },
    ],
    execution: {
      floor5Min: 'Notice the very next pull to procrastinate, name it aloud as "Resistance," and immediately do 3 minutes of the avoided task.',
      flow15Min: 'Set one non-negotiable daily "Pro appointment" on your calendar—treat missing it like skipping a flight.',
      notToDo: 'Never negotiate with Resistance in the morning ("maybe after I check one video")—start before the debate begins.',
      teachBackPrompt: 'What smart-sounding excuse does Resistance use on you most often to keep you in preparation mode instead of execution?',
    },
    bottomLineDelta:
      'Completes Tier 1 by giving you an emotional shield against procrastination: Dweck unlocks ego, and Pressfield gives you the Pro mindset to sit down even when you don’t feel like it.',
  },

  // =========================================================================
  // TIER 2: EXECUTION, HABITS & TIME ARCHITECTURE
  // =========================================================================
  {
    id: 'atomic-habits-clear',
    tier: 2,
    orderInTier: 1,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Behavior Engineering & Systems',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'You do not rise to the level of your goals—you fall to the level of your systems. Durable change comes from identity-based habits engineered through environment and tiny 1% loops.',
    pillars: [
      {
        title: '1. Systems, Identity & The Plateau of Latent Potential',
        points: [
          {
            lead: 'Every action is a vote for your identity',
            detail: 'Don’t aim to "read a book"—aim to become "a reader." One 5-minute Floor rep casts a real vote for your new identity.',
          },
          {
            lead: 'Survive the Valley of Disappointment',
            detail: 'Habits behave like warming an ice cube from 25°F to 31°F—nothing melts until 32°F. Early work is stored, never wasted.',
          },
          {
            lead: 'Winners and losers share the same goals',
            detail: 'Goals set direction, but repeatable daily systems determine actual progress.',
          },
        ],
      },
      {
        title: '2. The 4 Laws of Building Good Habits',
        points: [
          {
            lead: 'Law 1 — Make it Obvious (Cue)',
            detail: 'Use implementation intentions ("After [Anchor], I will [Habit] in [Place]") and design your environment so cues sit right in front of you.',
          },
          {
            lead: 'Law 2 — Make it Attractive (Craving)',
            detail: 'Bundle a needed habit with something enjoyable and join a culture where your target behavior is normal.',
          },
          {
            lead: 'Law 3 — Make it Easy (Response)',
            detail: 'Apply the Two-Minute Rule: scale any new habit down to a 2-minute gateway action; reduce friction steps ruthlessly.',
          },
          {
            lead: 'Law 4 — Make it Satisfying (Reward)',
            detail: 'Track streaks visibly and obey the rule "Never Miss Twice" so one off-day never turns into quitting.',
          },
        ],
      },
      {
        title: '3. Inverting the 4 Laws to Break Comfort Loops',
        points: [
          {
            lead: 'Make bad habits Invisible & Difficult',
            detail: 'Don’t fight willpower against your phone—remove scrolling apps from screen 1, log out, or put the phone in another room during focus blocks.',
          },
          {
            lead: 'Environment beats self-control',
            detail: 'Disciplined people aren’t stronger at resisting temptation—they structure their rooms and phones so they face fewer temptations.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Cue → Craving → Response → Reward', explanation: 'Every habit (good or comfort) runs on this 4-stage loop—engineer the cue and friction.' },
      { label: 'The Two-Minute Rule', explanation: 'Standardize showing up before optimizing duration; you cannot improve a habit that doesn’t exist.' },
      { label: 'Never Miss Twice', explanation: 'Missing once is an accident; missing twice is the start of a new habit.' },
    ],
    execution: {
      floor5Min: 'Write one Habit Stack sentence: "After I [existing daily anchor], I will open Memory Atlas for 5 minutes."',
      flow15Min: 'Audit your phone home screen and desk: remove 3 cues for comfort loops and place 3 visual cues for learning/health directly in sight.',
      notToDo: 'Never rely on willpower to resist a temptation sitting 6 inches from your hand—change the environment instead.',
      teachBackPrompt: 'Which of the 4 Laws (Obvious, Attractive, Easy, Satisfying) is currently missing from your daily training routine?',
    },
    bottomLineDelta:
      'Turns Tier 1 mindset insights into concrete behavioral engineering—giving you exact levers (Habit Stacking, 2-Minute Rule, friction inversion) so execution happens without burnout.',
  },
  {
    id: 'deep-work-newport',
    tier: 2,
    orderInTier: 2,
    title: 'Deep Work',
    author: 'Cal Newport',
    category: 'Attention & High-Value Output',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'In a distracted economy, the rare ability to focus without distraction on cognitively demanding tasks produces exponentially higher skill mastery and career value than hours of shallow busyness.',
    pillars: [
      {
        title: '1. Deep Work vs. Shallow Work',
        points: [
          {
            lead: 'Attention Residue destroys multitasking',
            detail: 'Every quick "10-second check" of a message leaves cognitive residue glued to the previous task, slashing reasoning speed for 15–20 minutes afterward.',
          },
          {
            lead: 'High-Quality Work = Time × Intensity',
            detail: 'One unbroken 60-minute monotask block outperforms four fragmented hours of half-attention.',
          },
          {
            lead: 'Busyness is a proxy for lack of clarity',
            detail: 'Answering messages fast feels productive only when you have not defined what genuinely valuable output looks like.',
          },
        ],
      },
      {
        title: '2. Ritualize Depth (Don’t Wing It)',
        points: [
          {
            lead: 'Pick a cadence: Rhythmic works best daily',
            detail: 'Lock the same daily deep-work slot on your calendar so you never burn willpower deciding *when* to focus.',
          },
          {
            lead: 'Install a strict shutdown ritual',
            detail: 'End work cleanly by reviewing tomorrow’s priority and closing open loops—giving your brain guilt-free recovery so deep work stays fresh.',
          },
          {
            lead: 'Keep a visible deep-hours tally',
            detail: 'Measure true uninterrupted deep blocks rather than vague hours spent staring at a screen.',
          },
        ],
      },
      {
        title: '3. Retrain Your Brain to Tolerate Boredom',
        points: [
          {
            lead: 'Don’t take breaks from distraction—take breaks from focus',
            detail: 'If you grab your phone every time you wait in line, you train your brain to panic at zero stimulation—destroying deep-work stamina.',
          },
          {
            lead: 'Schedule internet/social windows',
            detail: 'Keep yourself offline by default and open feeds only during planned windows instead of sprinkling them across the entire day.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Output = Time × Intensity of Focus', explanation: 'Doubling intensity halves the hours needed while raising craft quality.' },
      { label: 'Attention Residue', explanation: 'Even brief glances at notifications leave a lingering cognitive tax.' },
      { label: 'Shutdown Complete Ritual', explanation: 'A clear stop-signal prevents chronic low-grade burnout and protects sleep.' },
    ],
    execution: {
      floor5Min: 'Put your phone in another room (or Airplane Mode) for one clean 25-minute monotasking sprint right now.',
      flow15Min: 'Time-block tomorrow’s calendar with one protected 45–60 minute Deep Work block and write your exact Shutdown Ritual checklist.',
      notToDo: 'Never reward yourself with a "quick 2-minute scroll" in the middle of a study or build session.',
      teachBackPrompt: 'Where is Attention Residue silently eating the highest-value hour of your day?',
    },
    bottomLineDelta:
      'Upgrades Kwik’s monotasking advice into a full attention operating system—explaining Attention Residue and why boredom tolerance is the secret muscle behind deep execution.',
  },
  {
    id: 'essentialism-mckeown',
    tier: 2,
    orderInTier: 3,
    title: 'Essentialism: The Disciplined Pursuit of Less',
    author: 'Greg McKeown',
    category: 'Priority Management & Trade-Offs',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'If you don’t prioritize your own life, someone else will. Essentialism replaces doing slightly more of everything with deliberately eliminating the trivial many to pour full force into the vital few.',
    pillars: [
      {
        title: '1. The Core Mindset of Trade-Offs',
        points: [
          {
            lead: 'You can do anything, not everything',
            detail: 'Trying to move 10 directions by 1 millimeter leaves you exhausted with zero breakthroughs; pouring that same energy into 1 direction moves it a mile.',
          },
          {
            lead: 'Almost everything is noise',
            detail: 'Most opportunities, side projects, and inputs are merely "good"—and good opportunities are the #1 enemy of great ones.',
          },
          {
            lead: 'Trade-offs are inherent, not failures',
            detail: 'Stop asking "How can I fit both in?" and start asking "Which problem do I actually want to solve right now?"',
          },
        ],
      },
      {
        title: '2. Explore & Eliminate Ruthlessly',
        points: [
          {
            lead: 'The 90% Rule ("Hell Yes or No")',
            detail: 'Rate an option from 0–100 on your single most important criterion; anything below 90 automatically becomes a 0 (a clean no).',
          },
          {
            lead: 'Protect the asset (Sleep & Space)',
            detail: 'Overwork degrades judgment, causing you to say yes to trivial tasks. Space to think and 7–8 hours of sleep are strategic multipliers.',
          },
          {
            lead: 'Separate the decision from the relationship',
            detail: 'Saying a graceful, clear "no" to a request earns respect; saying a resentful "yes" leads to half-done work and burnout.',
          },
        ],
      },
      {
        title: '3. Execute with Buffer & Minimal Friction',
        points: [
          {
            lead: 'Build 50% time buffers',
            detail: 'Humans systematically underestimate tasks; adding buffer stops minor delays from cascading into panic.',
          },
          {
            lead: 'Remove the single biggest obstacle',
            detail: 'Instead of pushing harder with brute force, identify the #1 bottleneck slowing your essential task and strip it away.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'The 90% Rule', explanation: 'If it isn’t a clear 90+ out of 100 ("Hell yes"), treat it as a zero.' },
      { label: 'Energy Vector Diagram', explanation: '10 short arrows in 10 directions vs. 1 long arrow in your essential direction.' },
      { label: 'Protect the Asset', explanation: 'Your mind and rest are the primary production engine—never starve them to chase trivial volume.' },
    ],
    execution: {
      floor5Min: 'List every active project/goal competing for your attention right now, circle ONE essential focus for this month, and park the rest.',
      flow15Min: 'Write a "Not This Quarter" parking lot list so good-but-nonessential ideas stop scattering your daily execution.',
      notToDo: 'Never say yes to a new commitment just to avoid 10 seconds of awkwardness.',
      teachBackPrompt: 'What "pretty good" distraction do you need to park right now so your single essential priority can break through?',
    },
    bottomLineDelta:
      'Operationalizes the "priority management" and "Not-To-Do list" ideas from Jim Kwik Decoded into concrete decision filters (the 90% Rule and explicit trade-offs).',
  },
  {
    id: 'make-time-knapp-zeratsky',
    tier: 2,
    orderInTier: 4,
    title: 'Make Time',
    author: 'Jake Knapp & John Zeratsky',
    category: 'Daily Design & Anti-Scrolling Phone Architecture',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'The modern default day is hijacked by two forces—the Busy Bandwagon (endless reactive tasks) and Infinity Pools (bottomless feeds). Reclaim every day with a simple 4-step loop: Highlight, Laser, Energize, Reflect.',
    pillars: [
      {
        title: '1. Highlight: Pick One Daily Anchor',
        points: [
          {
            lead: 'One focal point between big goals and tiny tasks',
            detail: 'Choose ONE 60–90 minute Highlight each day based on Urgency, Satisfaction, or Joy—so at night you always know what made the day count.',
          },
          {
            lead: 'Put the Highlight on your calendar',
            detail: 'A Highlight without a scheduled time slot gets eaten by reactive tasks; treat it as an unmovable meeting with yourself.',
          },
        ],
      },
      {
        title: '2. Laser: Redesign Your Phone Against Infinity Pools',
        points: [
          {
            lead: 'Build a "Distraction-Free Phone"',
            detail: 'Remove infinite-scroll social apps, news feeds, and email from your home screen; replace that prime thumb slot with intentional tools (like Memory Atlas or books).',
          },
          {
            lead: 'Add deliberate friction (Log Out / No Badges)',
            detail: 'Logging out of distracting sites or turning off red notification badges adds just enough friction to wake up your conscious choice.',
          },
          {
            lead: 'Skip morning check-in',
            detail: 'Delay opening email/social feeds until after your morning Highlight or routine is complete.',
          },
        ],
      },
      {
        title: '3. Energize & Reflect (Anti-Burnout Loop)',
        points: [
          {
            lead: 'Treat your body like a daily battery',
            detail: 'Move 20 minutes daily, eat real food, time caffeine smartly (wait after waking; stop before afternoon), and protect dark, cool sleep.',
          },
          {
            lead: 'Run daily experiments, not rigid dogma',
            detail: 'Spend 2 minutes each evening rating your energy and whether you hit your Highlight—adjust one tactic tomorrow like a scientist, not a critic.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Highlight → Laser → Energize → Reflect', explanation: 'Four lightweight daily knobs you tune experimentally without guilt.' },
      { label: 'Infinity Pools', explanation: 'Any constantly refreshing feed (social, news, shorts) designed to drain hours with zero stopping cue.' },
      { label: 'Busy Bandwagon', explanation: 'The default culture of reactive inbox-clearing that crowds out meaningful highlights.' },
    ],
    execution: {
      floor5Min: 'Pick tomorrow’s single Highlight right now and move every Infinity Pool app off your Android phone’s first home screen.',
      flow15Min: 'Disable non-human notifications on your phone and schedule tomorrow’s Highlight directly in your calendar.',
      notToDo: 'Never keep an Infinity Pool app sitting in your thumb’s automatic home-screen spot.',
      teachBackPrompt: 'Which single Infinity Pool steals the most unscheduled minutes from your phone—and what friction barrier will you put in front of it today?',
    },
    bottomLineDelta:
      'The most practical anti-burnout bridge in Tier 2: directly aligns with your exact goal of opening Memory Atlas on your phone instead of falling into scrolling Infinity Pools.',
  },
];
