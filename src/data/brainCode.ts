import type { BrainAnimalCode } from '../types/atlas';

export interface BrainCodeQuestion {
  id: number;
  prompt: string;
  options: { label: string; code: BrainAnimalCode }[];
}

export interface BrainAnimalProfile {
  code: BrainAnimalCode;
  name: string;
  title: string;
  tagline: string;
  summary: string;
  notableExamples: string[];
  thrivesIn: string[];
  readBetter: { title: string; detail: string }[];
  rememberMore: { title: string; detail: string }[];
  problemSolving: { title: string; detail: string }[];
  accentColor: string;
}

// Exact 20-question assessment & scoring key decoded from Limitless Expanded Edition Ch. 17
export const BRAIN_CODE_QUESTIONS: BrainCodeQuestion[] = [
  {
    id: 1,
    prompt: 'When faced with a problem, you prefer to:',
    options: [
      { label: 'Consider multiple perspectives before making a decision', code: 'D' },
      { label: 'Trust your instincts and take immediate action', code: 'C' },
      { label: 'Analyze and strategize before taking action', code: 'O' },
      { label: 'Collaborate with others and build consensus', code: 'E' },
    ],
  },
  {
    id: 2,
    prompt: 'When learning something new, you:',
    options: [
      { label: 'Break it down into smaller, logical parts', code: 'O' },
      { label: 'Dive right in and learn through hands-on experience', code: 'C' },
      { label: 'Discuss and exchange ideas with others', code: 'E' },
      { label: 'Reflect on how it connects to your existing knowledge', code: 'D' },
    ],
  },
  {
    id: 3,
    prompt: 'In a group project, you usually:',
    options: [
      { label: 'Ensure everyone’s voice is heard and considered', code: 'E' },
      { label: 'Execute tasks quickly and efficiently', code: 'C' },
      { label: 'Offer creative ideas and solutions', code: 'D' },
      { label: 'Assign different roles to people based on their skills', code: 'O' },
    ],
  },
  {
    id: 4,
    prompt: 'When making decisions, you rely more on:',
    options: [
      { label: 'Intuition and gut feelings', code: 'C' },
      { label: 'Logic and reason', code: 'O' },
      { label: 'Personal values and principles', code: 'D' },
      { label: 'Input from others and group consensus', code: 'E' },
    ],
  },
  {
    id: 5,
    prompt: 'In your free time, you are most likely to:',
    options: [
      { label: 'Read or engage in intellectual pursuits', code: 'O' },
      { label: 'Pursue hobbies or interests that make use of your imagination', code: 'D' },
      { label: 'Socialize with friends or attend public events', code: 'E' },
      { label: 'Engage in physical activities or sports', code: 'C' },
    ],
  },
  {
    id: 6,
    prompt: 'Your approach to communication is:',
    options: [
      { label: 'Empathetic and understanding', code: 'D' },
      { label: 'Inclusive and open-minded', code: 'E' },
      { label: 'Passionate and expressive', code: 'C' },
      { label: 'Precise and direct', code: 'O' },
    ],
  },
  {
    id: 7,
    prompt: 'When setting goals, you:',
    options: [
      { label: 'Create detailed plans and timelines', code: 'O' },
      { label: 'Consider the broader impact of your goals', code: 'D' },
      { label: 'Prioritize speed', code: 'C' },
      { label: 'Regularly incorporate the ideas of others', code: 'E' },
    ],
  },
  {
    id: 8,
    prompt: 'You are most comfortable in a role that:',
    options: [
      { label: 'Fosters teamwork and cooperation', code: 'E' },
      { label: 'Allows you the time to think through tasks and challenges', code: 'O' },
      { label: 'Demands quick decisions and adaptability', code: 'C' },
      { label: 'Encourages a free flow of ideas', code: 'D' },
    ],
  },
  {
    id: 9,
    prompt: 'You feel most accomplished when you:',
    options: [
      { label: 'Bring people together and achieve a common goal', code: 'E' },
      { label: 'Complete a task efficiently', code: 'C' },
      { label: 'Come up with a fresh idea', code: 'D' },
      { label: 'Solve a complex problem', code: 'O' },
    ],
  },
  {
    id: 10,
    prompt: 'When giving feedback, you:',
    options: [
      { label: 'Share your thoughts with sensitivity and compassion', code: 'D' },
      { label: 'Speak candidly and directly', code: 'C' },
      { label: 'Encourage open dialogue and discussion', code: 'E' },
      { label: 'Provide objective, constructive criticism', code: 'O' },
    ],
  },
  {
    id: 11,
    prompt: 'In a classroom setting, which teaching style helps you learn the best?',
    options: [
      { label: 'Engaging in hands-on activities and learning through experience', code: 'C' },
      { label: 'Following a step-by-step, structured approach to learning', code: 'O' },
      { label: 'Using visual aids and tapping into your imagination', code: 'D' },
      { label: 'Participating in group discussions', code: 'E' },
    ],
  },
  {
    id: 12,
    prompt: 'When trying to persuade someone, how would you describe your style?',
    options: [
      { label: 'Receptive and understanding', code: 'E' },
      { label: 'Straightforward, brief, and rational', code: 'O' },
      { label: 'Dynamic and compelling', code: 'C' },
      { label: 'Animated and captivating', code: 'D' },
    ],
  },
  {
    id: 13,
    prompt: 'How do you typically handle conflict?',
    options: [
      { label: 'Analyze the situation and propose rational solutions', code: 'O' },
      { label: 'Address the issue head-on and take decisive action', code: 'C' },
      { label: 'Look for creative compromises', code: 'D' },
      { label: 'Foster open communication and understanding between all parties', code: 'E' },
    ],
  },
  {
    id: 14,
    prompt: 'Which work environment appeals to you the most?',
    options: [
      { label: 'A collaborative and supportive atmosphere', code: 'E' },
      { label: 'A structured and organized setting', code: 'O' },
      { label: 'A fast-paced and energetic environment', code: 'C' },
      { label: 'A space that encourages innovation and brainstorming', code: 'D' },
    ],
  },
  {
    id: 15,
    prompt: 'Which of the following tasks do you enjoy the most?',
    options: [
      { label: 'Completing a physical challenge or competition', code: 'C' },
      { label: 'Designing a new product or concept', code: 'D' },
      { label: 'Leading a team or facilitating a group discussion', code: 'E' },
      { label: 'Doing a deep dive on a collection of data', code: 'O' },
    ],
  },
  {
    id: 16,
    prompt: 'How do you usually handle stress?',
    options: [
      { label: 'Create a plan to tackle the source of the stress', code: 'O' },
      { label: 'Talk it out with someone you trust', code: 'E' },
      { label: 'Engage in physical activities to release tension', code: 'C' },
      { label: 'Find a creative outlet to express your emotions', code: 'D' },
    ],
  },
  {
    id: 17,
    prompt: 'When planning a vacation, you prefer to:',
    options: [
      { label: 'Build a detailed itinerary in advance', code: 'O' },
      { label: 'Choose a destination with many fascinating places to visit', code: 'D' },
      { label: 'Go on an adventure with minimal planning', code: 'C' },
      { label: 'Go with a group and spend most of your time together', code: 'E' },
    ],
  },
  {
    id: 18,
    prompt: 'What type of movie or TV show do you enjoy the most?',
    options: [
      { label: 'Action or thriller', code: 'C' },
      { label: 'Mystery or crime drama', code: 'O' },
      { label: 'Science fiction or fantasy', code: 'D' },
      { label: 'Drama or comedy with strong character relationships', code: 'E' },
    ],
  },
  {
    id: 19,
    prompt: 'Which statement best describes your approach to time management?',
    options: [
      { label: 'You understand that some ideas might throw off your schedule, and you’re fine with that', code: 'D' },
      { label: 'Once you create a schedule, you do your best to stick to it', code: 'O' },
      { label: 'You prefer to be flexible and adapt to changing priorities', code: 'C' },
      { label: 'The best way to stay on schedule is to spread the work around', code: 'E' },
    ],
  },
  {
    id: 20,
    prompt: 'Which of these best describes your approach to personal growth?',
    options: [
      { label: 'Always considering a new way of doing things', code: 'D' },
      { label: 'Building strong relationships and learning from others', code: 'E' },
      { label: 'Embracing challenges and pushing your limits', code: 'C' },
      { label: 'Regularly analyzing your strengths and weaknesses to find areas for improvement', code: 'O' },
    ],
  },
];

export const BRAIN_ANIMAL_PROFILES: Record<BrainAnimalCode, BrainAnimalProfile> = {
  C: {
    code: 'C',
    name: 'Cheetah',
    title: 'The Agile Cheetah',
    tagline: 'Fast instinct, rapid execution, high adaptability under pressure',
    summary:
      'Agile Cheetahs excel at quick thinking, immediate action, and adapting on the move. You learn fastest by doing, experimenting, and pushing into timed challenges rather than rigid routines.',
    notableExamples: ['Richard Branson', 'Serena Williams', 'Steve Jobs'],
    thrivesIn: ['Fast-paced execution', 'Live experimentation', 'Timed sprints & athletics'],
    readBetter: [
      { title: 'Skim & Scan First', detail: 'Preview headings and keywords rapidly to map the core ideas before diving deep.' },
      { title: 'Time-Box Reading Sprints', detail: 'Set clear page or WPM targets (like the 4-3-2-1 speed drill) to lock attention.' },
      { title: 'Practice Active Reading', detail: 'Make predictions and connect passages directly to real actions you will take today.' },
    ],
    rememberMore: [
      { title: 'Learn by Doing', detail: 'Anchor ideas through hands-on drills and physical Body Folders instead of passive re-reading.' },
      { title: 'Dynamic Visualization', detail: 'Use explosive motion and exaggerated action scenes in Chain Linking stories.' },
      { title: 'Teach Immediately', detail: 'Explain what you just learned out loud right after finishing a session.' },
    ],
    problemSolving: [
      { title: 'Trust Calibrated Instincts', detail: 'Use rapid pattern recognition when time is tight and iterate quickly.' },
      { title: 'Test & Adjust Fast', detail: 'Run small real-world experiments and refine from live outcomes.' },
      { title: 'Balance with Other Views', detail: 'Invite an Owl or Elephant perspective before irreversible commitments.' },
    ],
    accentColor: '#D94826',
  },
  O: {
    code: 'O',
    name: 'Owl',
    title: 'The Wise Owl',
    tagline: 'Deep analysis, logical structure, precision pattern mastery',
    summary:
      'Wise Owls thrive on breaking complex domains into clean architectures, spotting logical patterns, and examining details thoroughly. Structured mnemonics and spaced repetition amplify your natural rigor.',
    notableExamples: ['Albert Einstein', 'Marie Curie', 'Warren Buffett'],
    thrivesIn: ['Software engineering', 'Research science', 'Systems architecture'],
    readBetter: [
      { title: 'Build a Structural Outline', detail: 'Map the chapter hierarchy first so every new detail locks into an exact slot.' },
      { title: 'Capture & Create Notes', detail: 'Use the T.I.P. framework (Think, Identify, Prioritize) to distill signal cleanly.' },
      { title: 'Evaluate Patterns Critically', detail: 'Compare frameworks, test assumptions, and connect new concepts to prior models.' },
    ],
    rememberMore: [
      { title: 'Structured Mnemonic Codes', detail: 'Lean heavily into the 0–9 Major System, Sun List pegs, and indexed Periodic groups.' },
      { title: 'Hierarchical Grouping', detail: 'Chunk facts into clean families (e.g., 10-element story chapters or 10-station rooms).' },
      { title: 'Spaced Repetition Cadence', detail: 'Schedule systematic SM-2 reviews to convert short-term mastery into permanent recall.' },
    ],
    problemSolving: [
      { title: 'Decompose to Root Causes', detail: 'Break big challenges into discrete sub-problems and first principles.' },
      { title: 'Compare Alternatives Objectively', detail: 'Weigh pros, cons, and second-order effects using clear criteria.' },
      { title: 'Post-Action Reflection', detail: 'Study your errors systematically so every mistake upgrades your mental model.' },
    ],
    accentColor: '#1D5FD6',
  },
  D: {
    code: 'D',
    name: 'Dolphin',
    title: 'The Creative Dolphin',
    tagline: 'Original synthesis, vivid imagination, cross-domain intuition',
    summary:
      'Creative Dolphins shine when turning abstract material into vivid stories, visual metaphors, and unexpected connections. Story Mode and multi-sensory imagery are your natural superpower.',
    notableExamples: ['Walt Disney', 'Frida Kahlo', 'Leonardo da Vinci'],
    thrivesIn: ['Design & architecture', 'Writing & storytelling', 'Creative strategy'],
    readBetter: [
      { title: 'Visualize Movies While Reading', detail: 'Convert prose into vivid cinematic scenes instead of subvocalizing every word.' },
      { title: 'Connect Distant Ideas', detail: 'Link what you read to unrelated disciplines to spark original insights.' },
      { title: 'Color-Code Key Themes', detail: 'Mark concepts visually so spatial recall triggers whole arguments at a glance.' },
    ],
    rememberMore: [
      { title: 'Story Mode & Narrative Chains', detail: 'Weave dry lists (Periodic Table, Multiplication) into outrageous, unforgettable stories.' },
      { title: 'Mind Maps & Visual Blueprints', detail: 'Sketch spatial relationships between ideas rather than linear bullet lists.' },
      { title: 'Multi-Sensory Hooks', detail: 'Combine Baroque music, distinct visual colors, and physical movement while encoding.' },
    ],
    problemSolving: [
      { title: 'Reframe the Constraints', detail: 'Explore unconventional angles and Six Thinking Hats perspectives.' },
      { title: 'Spot Hidden Patterns', detail: 'Bridge trends across separate domains that specialists overlook.' },
      { title: 'Hold the Big Picture', detail: 'Anchor creative leaps inside practical frameworks so ideas ship cleanly.' },
    ],
    accentColor: '#0E7C86',
  },
  E: {
    code: 'E',
    name: 'Elephant',
    title: 'The Empathetic Elephant',
    tagline: 'Relational intelligence, memory palaces, collaborative synthesis',
    summary:
      'Empathetic Elephants possess exceptional emotional intelligence and deep associative recall—especially when material connects to people, meaningful stories, and familiar Memory Palaces.',
    notableExamples: ['Oprah Winfrey', 'Nelson Mandela', 'Mother Teresa'],
    thrivesIn: ['Teaching & mentorship', 'Leadership & facilitation', 'Community building'],
    readBetter: [
      { title: 'Discuss & Paraphrase', detail: 'Talk through takeaways with a learning buddy or summarize them in your own voice.' },
      { title: 'Pair Audio + Visual Reading', detail: 'Engage empathy and rhythm by combining audiobooks with scheduled daily reading blocks.' },
      { title: 'Protect Dedicated Reflection Time', detail: 'Anchor a consistent daily calendar slot so reading stays a restorative ritual.' },
    ],
    rememberMore: [
      { title: 'Memory Palaces (Method of Loci)', detail: 'Store ideas inside familiar, emotionally meaningful home rooms and walked routes.' },
      { title: 'Teach-Back & Active Recall', detail: 'Review by explaining concepts as if coaching a friend—emotion locks memory.' },
      { title: 'B.E. S.U.A.V.E. Name Mastery', detail: 'Turn genuine curiosity about people’s stories into effortless name-face recall.' },
    ],
    problemSolving: [
      { title: 'Gather Diverse Perspectives', detail: 'Synthesize insights from Cheetahs, Owls, and Dolphins before deciding.' },
      { title: 'Build Durable Alignment', detail: 'Design solutions people genuinely buy into and sustain over time.' },
      { title: 'Balance Empathy & Objectivity', detail: 'Weigh human impact alongside crisp measurable outcomes.' },
    ],
    accentColor: '#147A50',
  },
};
