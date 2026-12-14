export interface KeyItem {
  id: string;
  order: number;
  title: string;
  cue: string;
  action: string;
}

export const TEN_KEYS: KeyItem[] = [
  { id: 'k1', order: 1, title: 'Good Brain Diet', cue: 'Fuel your gray matter', action: 'Eat at least 2 foods from the Top 10 Brain Foods list today.' },
  { id: 'k2', order: 2, title: 'Killing ANTs', cue: 'Reframe Automatic Negative Thoughts', action: 'Catch one limiting thought and reply with "How can I learn this?"' },
  { id: 'k3', order: 3, title: 'Exercise', cue: 'As your body moves, your brain grooves', action: 'Complete at least 15–20 minutes of movement or hourly 3-minute bursts.' },
  { id: 'k4', order: 4, title: 'Brain Nutrients', cue: 'Targeted neuro-support', action: 'Stay hydrated and support omega-3 DHA, B vitamins, and whole micronutrients.' },
  { id: 'k5', order: 5, title: 'Positive Peer Group', cue: 'Who you spend time with is who you become', action: 'Connect intentionally with someone who stretches your curiosity or craft.' },
  { id: 'k6', order: 6, title: 'Clean Environment', cue: 'Clear space, clear mind', action: 'Declutter your workspace, open fresh air, and silence non-essential notifications.' },
  { id: 'k7', order: 7, title: 'Sleep', cue: 'Consolidate memory & clear brain plaque', action: 'Protect 7–8 hours of quality sleep and log one morning dream detail (R.E.A.).' },
  { id: 'k8', order: 8, title: 'Brain Protection', cue: 'Guard your only supercomputer', action: 'Take screen breaks, avoid phone scrolling first thing, and protect physical safety.' },
  { id: 'k9', order: 9, title: 'New Learnings', cue: 'Daily neuroplasticity workout', action: 'Complete one Superbrain Refresher day, Story Mode chapter, or 15m reading block.' },
  { id: 'k10', order: 10, title: 'Stress Management', cue: 'Lower cortisol to keep recall open', action: 'Take 5 slow box breaths, step outside, or schedule 15 minutes of digital white space.' },
];

export const TOP_10_BRAIN_FOODS = [
  { id: 'f1', name: 'Avocados', benefit: 'Monounsaturated fats supporting steady cerebral blood flow' },
  { id: 'f2', name: 'Blueberries', benefit: 'Antioxidants protecting neurons against oxidative stress' },
  { id: 'f3', name: 'Broccoli', benefit: 'Vitamin K linked to sharper memory and cognitive processing' },
  { id: 'f4', name: 'Dark Chocolate', benefit: 'Flavonoids and endorphins lifting focus and calm alertness' },
  { id: 'f5', name: 'Eggs', benefit: 'Rich in choline, a core precursor for memory neurotransmitters' },
  { id: 'f6', name: 'Green Leafy Veggies', benefit: 'Vitamin E and folate slowing cognitive aging' },
  { id: 'f7', name: 'Wild Salmon', benefit: 'Omega-3 EPA/DHA essential for neural membrane structure' },
  { id: 'f8', name: 'Turmeric', benefit: 'Curcumin lowering inflammation and boosting brain oxygen' },
  { id: 'f9', name: 'Walnuts', benefit: 'Plant omega-3s and vitamin E defending neural pathways' },
  { id: 'f10', name: 'Water', benefit: 'Brain is ~80% water; even mild dehydration triggers brain fog' },
];

export const MORNING_ROUTINE_STEPS = [
  { id: 'm1', label: 'Recall dreams (R.E.A.: Record, Eyes closed, Affirm)' },
  { id: 'm2', label: 'Make your bed immediately for first small win' },
  { id: 'm3', label: 'Hydrate with a tall glass of water before caffeine' },
  { id: 'm4', label: 'Brush teeth with non-dominant hand (neuroplasticity)' },
  { id: 'm5', label: '3–5 minute movement + deep breathing to oxygenate brain' },
  { id: 'm6', label: 'Zero phone / notifications for first 30 minutes' },
  { id: 'm7', label: '15 minutes of reading or Superbrain Refresher drill' },
];

export interface BodyStation {
  order: number;
  part: string;
  anchorCue: string;
  svgX: number;
  svgY: number;
}

export const BODY_FOLDER_STATIONS: BodyStation[] = [
  { order: 1, part: 'Top of Head', anchorCue: 'Crown — balance an oversized object right on top', svgX: 110, svgY: 26 },
  { order: 2, part: 'Nose', anchorCue: 'Center of face — imagine smells or things bursting out', svgX: 110, svgY: 56 },
  { order: 3, part: 'Mouth', anchorCue: 'Taste & crunch — chew or shout out the item vividly', svgX: 110, svgY: 74 },
  { order: 4, part: 'Ears', anchorCue: 'Sound & clip — hang noisy items like giant earrings', svgX: 142, svgY: 56 },
  { order: 5, part: 'Larynx / Throat', anchorCue: 'Swallow or wrap — feel texture right at your neck', svgX: 110, svgY: 100 },
  { order: 6, part: 'Shoulders', anchorCue: 'Carry weight — haul giant loads on both shoulders', svgX: 158, svgY: 126 },
  { order: 7, part: 'Collarbone / Chest', anchorCue: 'Heartbeat — pin an animated badge across your chest', svgX: 110, svgY: 148 },
  { order: 8, part: 'Fingers', anchorCue: 'Touch & grab — grip slippery or glowing items with all ten', svgX: 176, svgY: 214 },
  { order: 9, part: 'Belly', anchorCue: 'Core bounce — picture the item spinning inside your stomach', svgX: 110, svgY: 204 },
  { order: 10, part: 'Seat / Knees', anchorCue: 'Sit & spring — sit directly on a cushion made of the item', svgX: 110, svgY: 274 },
];

export interface SunPeg {
  number: number;
  peg: string;
  reason: string;
  visualCue: string;
}

export const SUN_LIST_PEGS: SunPeg[] = [
  { number: 1, peg: 'Sun', reason: 'There is 1 blazing sun in our sky', visualCue: 'Radiating fiery rays that melt or illuminate your item' },
  { number: 2, peg: 'Socks', reason: 'Socks always come in a pair of 2', visualCue: 'Stuff your target item awkwardly into two giant striped socks' },
  { number: 3, peg: 'Traffic Light', reason: '3 glowing lenses: red, yellow, green', visualCue: 'Your item flashing brightly inside all three traffic signals' },
  { number: 4, peg: 'Car', reason: '4 spinning wheels on every car', visualCue: 'Your item driving recklessly or strapped to the hood of a sports car' },
  { number: 5, peg: 'Star', reason: '5 sharp points on a classic star', visualCue: 'Impale or hang your item on five dazzling golden star points' },
  { number: 6, peg: 'Soda (6-Pack)', reason: '6 cans snapped into a soda ring', visualCue: 'Fizzing cola spraying all over your target concept' },
  { number: 7, peg: 'Rainbow', reason: '7 vivid bands of color arcing across the sky', visualCue: 'Slide your item down a giant glowing rainbow bridge' },
  { number: 8, peg: 'Octopus', reason: '8 wriggling tentacles', visualCue: 'An octopus juggling eight copies of your target item simultaneously' },
  { number: 9, peg: 'Cat', reason: 'A cat has 9 lives', visualCue: 'A giant mischievous cat pouncing right onto your target item' },
  { number: 10, peg: 'Toes', reason: '10 toes across both feet', visualCue: 'Balancing your target item awkwardly on all ten wiggling toes' },
];

export interface MajorDigit {
  digit: string;
  sounds: string;
  mnemonic: string;
  sampleWords: string[];
}

export const MAJOR_SYSTEM_DIGITS: MajorDigit[] = [
  { digit: '0', sounds: 'S, Z, soft C', mnemonic: 'Zero begins with Z; "s" sounds like the hiss of a tire (0 shape)', sampleWords: ['Sea', 'Zoo', 'Saw', 'Ice'] },
  { digit: '1', sounds: 'T, D, Th', mnemonic: 't and d each have 1 vertical downstroke', sampleWords: ['Tie', 'Tea', 'Hat', 'Toe'] },
  { digit: '2', sounds: 'N', mnemonic: 'lowercase n has 2 vertical downstrokes', sampleWords: ['Noah', 'Hen', 'Knee', 'Sun'] },
  { digit: '3', sounds: 'M', mnemonic: 'lowercase m has 3 downstrokes (or 3 turned on its side)', sampleWords: ['Ma', 'Ham', 'Home', 'Yam'] },
  { digit: '4', sounds: 'R', mnemonic: 'fouR ends in R', sampleWords: ['Rye', 'Ear', 'Car', 'Oar'] },
  { digit: '5', sounds: 'L', mnemonic: '5 fingers open form an L with thumb and index finger', sampleWords: ['Law', 'Owl', 'Oil', 'Hill'] },
  { digit: '6', sounds: 'J, Sh, Ch, soft G', mnemonic: '6 rotated mirrors a cursive J', sampleWords: ['Shoe', 'Jaw', 'Jay', 'Ash'] },
  { digit: '7', sounds: 'K, hard C, hard G, Q', mnemonic: 'Capital K looks like two 7s joined back-to-back', sampleWords: ['Key', 'Cow', 'Oak', 'Egg'] },
  { digit: '8', sounds: 'F, V, Ph', mnemonic: 'Cursive f has two loops just like an 8', sampleWords: ['Ivy', 'Fee', 'Ufo', 'Hive'] },
  { digit: '9', sounds: 'P, B', mnemonic: '9 mirrored horizontally forms P, flipped forms b', sampleWords: ['Bee', 'Pie', 'Bay', 'Ape'] },
];

export const MAJOR_TWO_DIGIT_PEGS: Record<string, string> = {
  '00': 'Sauce', '01': 'Suit', '02': 'Sun', '03': 'Sumo', '04': 'Sore/Sword', '05': 'Sail', '06': 'Sash', '07': 'Sock', '08': 'Sofa', '09': 'Soap',
  '10': 'Dice', '11': 'Toad/Tot', '12': 'Tin', '13': 'Team/Tomb', '14': 'Tire', '15': 'Tail', '16': 'Dish', '17': 'Duck/Tack', '18': 'Dove', '19': 'Tub',
  '20': 'Nose', '21': 'Net', '22': 'Nun/Neon', '23': 'Gnome', '24': 'Nero/Oar', '25': 'Nail', '26': 'Notch', '27': 'Neck', '28': 'Knife', '29': 'Knob',
  '30': 'Mouse', '31': 'Mat', '32': 'Moon', '33': 'Mummy', '34': 'Hammer', '35': 'Mail', '36': 'Match', '37': 'Mug', '38': 'Muff', '39': 'Map',
  '40': 'Rose', '41': 'Rat/Road', '42': 'Rhino/Rain', '43': 'Ram', '44': 'Roar/Rower', '45': 'Rail', '46': 'Rash/Roach', '47': 'Rock', '48': 'Roof', '49': 'Rope',
  '50': 'Lasso', '51': 'Lid/Lute', '52': 'Lion', '53': 'Lime', '54': 'Lure', '55': 'Lily', '56': 'Leash', '57': 'Lock', '58': 'Leaf', '59': 'Lip',
  '60': 'Cheese', '61': 'Jet', '62': 'Chain', '63': 'Jam', '64': 'Chair', '65': 'Jail', '66': 'Judge', '67': 'Chalk', '68': 'Chef', '69': 'Ship',
  '70': 'Case/Kiss', '71': 'Cat', '72': 'Can/Cane', '73': 'Comb', '74': 'Car', '75': 'Coal', '76': 'Cage', '77': 'Cake', '78': 'Cave', '79': 'Cap/Cup',
  '80': 'Vase', '81': 'Foot', '82': 'Fan/Van', '83': 'Foam', '84': 'Fire', '85': 'File', '86': 'Fish', '87': 'Fig/Fork', '88': 'Fife', '89': 'Fob',
  '90': 'Bus', '91': 'Bat', '92': 'Bone', '93': 'Bomb', '94': 'Bear', '95': 'Bell', '96': 'Beach', '97': 'Book', '98': 'Beef', '99': 'Baby',
};

export interface SpeedPassage {
  id: string;
  title: string;
  category: string;
  wordCount: number;
  text: string;
  comprehensionQuestion: string;
  answerHint: string;
}

export const SPEED_READING_PASSAGES: SpeedPassage[] = [
  {
    id: 'sr-1',
    title: 'Why Faster Readers Comprehend More',
    category: 'Limitless Ch. 14 Core',
    wordCount: 186,
    text: 'Many people assume that slowing down improves reading comprehension, yet the opposite often happens when you feed a powerful mind one word at a time. Imagine driving through a quiet neighborhood at fifteen miles per hour. Because the pace barely engages your attention, you sip coffee, glance at messages, and mentally rehearse your grocery list. Now picture driving a race car around sharp hairpin turns at full speed. Suddenly your focus locks completely onto the road ahead, the apex of every corner, and the traffic around you. Reading works the same way. When you read too slowly, your brain grows bored and hunts for entertainment in distractions, causing regression and daydreaming. Using a visual pacer pulls your eyes smoothly forward because human vision naturally tracks motion. As you cross three hundred words per minute, subvocalization begins to fade and words stop feeling like an inner spoken monologue. Instead, ideas assemble directly into vivid mental movies. Speed creates focus, and focused visualization creates deeper understanding and lasting long-term recall across every book you study.',
    comprehensionQuestion: 'Why does reading slowly often decrease comprehension according to the race-car analogy?',
    answerHint: 'A slow pace starves and bores the brain, causing attention to wander into distractions and regression; faster paced motion locks focus.',
  },
  {
    id: 'sr-2',
    title: 'The Architecture of Spatial Memory',
    category: 'Method of Loci & Superbrain',
    wordCount: 192,
    text: 'More than twenty-five hundred years ago, the Greek poet Simonides survived a banquet hall collapse and discovered that he could identify every guest simply by picturing where each person had been seated around the room. That realization gave birth to the Method of Loci, known today as the Memory Palace. Human brains evolved across millennia as extraordinary spatial navigators. Our ancestors did not need to memorize abstract spreadsheets or password strings, yet survival depended on remembering exact rivers, trails, shelters, and food locations. Whenever you anchor an unfamiliar speech point, chemical element, or historical date onto a physical corner of a room you know effortlessly, you recruit ancient hippocampal map circuits that hold memories effortlessly. The secret is procedural order. Walk clockwise around a room noticing ten clear landmarks—the doorway, the floor lamp, the armchair, the bookshelf, the window—and place one exaggerated, emotional scene at every stop. Because information combined with emotion and location creates durable neural hooks, reviewing a palace feels less like studying and more like taking a calm walk through home.',
    comprehensionQuestion: 'Why should your path through a Memory Palace room stay clockwise and procedural?',
    answerHint: 'Consistent procedural order prevents zigzagging confusion so each physical landmark automatically cues the next talking point in sequence.',
  },
  {
    id: 'sr-3',
    title: 'Neuroplasticity and the Brain Muscle',
    category: 'Superbrain Fundamentals',
    wordCount: 178,
    text: 'For centuries, people believed intelligence and memory were fixed traits like shoe size or eye color. Modern neuroscience dismantled that myth completely. Your brain contains roughly eighty-six billion neurons forming trillions of dynamic synaptic links that reshape continuously in response to novelty, attention, and deliberate practice. Neuroscientists call this lifelong adaptability neuroplasticity. Just as a skeletal muscle weakens when locked inside a sling for months, mental recall grows sluggish whenever we outsource every phone number, direction, and insight to digital screens. Jim Kwik calls that gradual erosion Digital Dementia. Reversing it requires small, simple daily steps rather than heroic weekend cramming. Ten minutes of active chain linking, learning three new foreign words with vivid keyword hooks, brushing your teeth with your non-dominant hand, and protecting restorative sleep all send unmistakable biological signals that your neural network is still growing. There is no such thing as a permanently bad memory—only an untrained memory waiting for better mechanics and daily motion.',
    comprehensionQuestion: 'What causes Digital Dementia and what reverses it?',
    answerHint: 'Outsourcing everyday memory and thinking to devices causes cognitive muscles to weaken; consistent small daily challenges and active recall rebuild neuroplasticity.',
  },
];
