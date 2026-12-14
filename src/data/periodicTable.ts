export interface PeriodicElement {
  number: number;
  symbol: string;
  name: string;
  category:
    | 'nonmetal'
    | 'noble-gas'
    | 'alkali'
    | 'alkaline-earth'
    | 'metalloid'
    | 'halogen'
    | 'transition'
    | 'post-transition'
    | 'lanthanide'
    | 'actinide';
  group: number;
  period: number;
  mass: string;
}

export interface ElementStoryBeat {
  atomicNumber: number;
  soundCue: string;
  actionVerb: string;
  majorLock: string;
  storyScene: string;
}

export interface PeriodicChapter {
  id: string;
  title: string;
  rangeLabel: string;
  setting: string;
  description: string;
  beats: ElementStoryBeat[];
}

export const PERIODIC_STORY_CHAPTERS: PeriodicChapter[] = [
  {
    id: 'ch1-rocket',
    title: 'Chapter 1: The Rocket Launch (Elements 1–10)',
    rangeLabel: 'H (1) → Ne (10)',
    setting: 'Downtown Street Launchpad — Jim Kwik’s Exact Fire Hydrant Chain',
    description:
      'Jim Kwik’s classic 10-word Fire Hydrant story secretly maps directly onto Elements 1 through 10! Walk the rocket launch from a blasting Fire Hydrant (H) to a flashing Neon Sign (Ne).',
    beats: [
      { atomicNumber: 1, soundCue: 'Fire HYDRANT (H)', actionVerb: 'BLASTS', majorLock: '1 = Tie', storyScene: 'A colossal red Fire HYDRANT wearing a blazing silk TIE (1) blasts pressurized water straight toward space.' },
      { atomicNumber: 2, soundCue: 'HELIUM Balloons (He)', actionVerb: 'LIFTS', majorLock: '2 = Noah', storyScene: 'A thousand squeaking HELIUM balloons yank the hydrant right out of the concrete, floating past NOAH’s (2) ark in the clouds.' },
      { atomicNumber: 3, soundCue: 'LITHIUM Batteries (Li)', actionVerb: 'EXPLODES', majorLock: '3 = Ma', storyScene: 'Flying LITHIUM phone batteries smash the balloons in bright crimson sparks as MA (3) ducks below.' },
      { atomicNumber: 4, soundCue: 'BERYLLIUM Barrels (Be)', actionVerb: 'LAUNCHES', majorLock: '4 = Rye', storyScene: 'Giant emerald-green BERYLLIUM barrels packed with RYE (4) cannon-launch the batteries skyward.' },
      { atomicNumber: 5, soundCue: 'BORON Wooden Board (B)', actionVerb: 'CATAPULTS', majorLock: '5 = Law', storyScene: 'Every barrel bounces off a massive BORON wooden seesaw BOARD stamped with the scales of LAW (5).' },
      { atomicNumber: 6, soundCue: 'CARBON Diamond (C)', actionVerb: 'BALANCES', majorLock: '6 = Shoe', storyScene: 'The board balances right on a blinding giant CARBON diamond tucked inside a crystal SHOE (6).' },
      { atomicNumber: 7, soundCue: 'NITROGEN Knight (N)', actionVerb: 'SPRINTS', majorLock: '7 = Key', storyScene: 'A clanking NITROGEN KNIGHT unlocks the diamond with a golden KEY (7) and sprints down the avenue.' },
      { atomicNumber: 8, soundCue: 'OXYGEN Ox (O)', actionVerb: 'HALTS', majorLock: '8 = Ivy', storyScene: 'A massive snorting OXYGEN OX tangled in green IVY (8) steps across the road, puffing clouds of pure O2.' },
      { atomicNumber: 9, soundCue: 'FLUORINE Toothpaste (F)', actionVerb: 'SCRUBS', majorLock: '9 = Bee', storyScene: 'The knight squeezes giant FLUORINE fluoride toothpaste to scrub the ox’s gleaming teeth while a giant BEE (9) buzzes.' },
      { atomicNumber: 10, soundCue: 'NEON Sign (Ne)', actionVerb: 'FLASHES', majorLock: '10 = Dice', storyScene: 'The ox steps aside revealing a towering NEON SIGN flashing lucky DICE (10) in glowing electric orange.' },
    ],
  },
  {
    id: 'ch2-kitchen',
    title: 'Chapter 2: The Electric Kitchen (Elements 11–20)',
    rangeLabel: 'Na (11) → Ca (20)',
    setting: 'Sizzling Midnight Diner — Salty Nachos to Calcium Milk',
    description:
      'Step through the Neon Sign doors straight into an absurd glowing diner where Elements 11 through 20 collide across the kitchen counter.',
    beats: [
      { atomicNumber: 11, soundCue: 'SODIUM Nachos (Na)', actionVerb: 'CRUNCHES', majorLock: '11 = Toad', storyScene: 'Inside the neon diner, a giant TOAD (11) pours blinding white SODIUM salt over a mountain of crunchy NA-chos.' },
      { atomicNumber: 12, soundCue: 'MAGNESIUM Magnet (Mg)', actionVerb: 'SNAPS', majorLock: '12 = Tin', storyScene: 'A blindingly bright MAGNESIUM white-hot magnet snaps every TIN (12) can off the diner shelf.' },
      { atomicNumber: 13, soundCue: 'ALUMINUM Foil Helmet (Al)', actionVerb: 'WRAPS', majorLock: '13 = Team', storyScene: 'A football TEAM (13) bursts in wearing shiny crinkled ALUMINUM foil helmets reflecting the glare.' },
      { atomicNumber: 14, soundCue: 'SILICON Microchip (Si)', actionVerb: 'COMPUTES', majorLock: '14 = Tire', storyScene: 'They roll a massive rubber TIRE (14) studded with glowing blue SILICON computer microchips across the tiles.' },
      { atomicNumber: 15, soundCue: 'PHOSPHORUS Matchsticks (P)', actionVerb: 'IGNITES', majorLock: '15 = Tail', storyScene: 'Sparks from the tire light a giant bouquet of PHOSPHORUS matchsticks tied to a comet’s TAIL (15).' },
      { atomicNumber: 16, soundCue: 'SULFUR Rotten Eggs (S)', actionVerb: 'STINKS', majorLock: '16 = Dish', storyScene: 'The matches fry a giant yellow SULFUR omelet on a sizzling DISH (16) releasing pungent volcano steam.' },
      { atomicNumber: 17, soundCue: 'CHLORINE Pool (Cl)', actionVerb: 'SPLASHES', majorLock: '17 = Duck', storyScene: 'To wash away the sulfur smell, a yellow rubber DUCK (17) splashes a turquoise wave of CHLORINE pool water.' },
      { atomicNumber: 18, soundCue: 'ARGON "Are Gone!" (Ar)', actionVerb: 'VANISHES', majorLock: '18 = Dove', storyScene: 'A white magician’s DOVE (18) flaps once and the customers "ARE GONE!" (ARGON) in a lazy purple noble-gas mist.' },
      { atomicNumber: 19, soundCue: 'POTASSIUM Banana Pot (K)', actionVerb: 'SPILLS', majorLock: '19 = Tub', storyScene: 'Left behind is a giant BATHTUB (19) overflowing with a POT of glowing K-shaped POTASSIUM bananas.' },
      { atomicNumber: 20, soundCue: 'CALCIUM Skeleton Milk (Ca)', actionVerb: 'CLATTERS', majorLock: '20 = Nose', storyScene: 'A dancing white CALCIUM skeleton balances a cold glass of milk right on its NOSE (20) to end the kitchen act.' },
    ],
  },
  {
    id: 'ch3-forge',
    title: 'Chapter 3: The Heavy Metal Forge (Elements 21–30)',
    rangeLabel: 'Sc (21) → Zn (30)',
    setting: 'First Row of Transition Metals — Blacksmith Foundry',
    description:
      'Step out the kitchen back door into a roaring iron foundry where the ten iconic transition metals (Scandium through Zinc) hammer out in sequence.',
    beats: [
      { atomicNumber: 21, soundCue: 'SCANDIUM Scanner (Sc)', actionVerb: 'SCANS', majorLock: '21 = Net', storyScene: 'A Viking barcode SCANNER (SCANDIUM) zaps through a glowing fishing NET (21) at the foundry entrance.' },
      { atomicNumber: 22, soundCue: 'TITANIUM Titan Robot (Ti)', actionVerb: 'TOWERS', majorLock: '22 = Neon', storyScene: 'A colossal lightweight TITANIUM Titan robot glowing with NEON (22) welds guards the forge anvil.' },
      { atomicNumber: 23, soundCue: 'VANADIUM Delivery Van (V)', actionVerb: 'CRASHES', majorLock: '23 = Gnome', storyScene: 'A roaring steel VAN driven by a bearded GNOME (23) smashes through the gate loaded with VANADIUM springs.' },
      { atomicNumber: 24, soundCue: 'CHROMIUM Chrome Bumper (Cr)', actionVerb: 'BLINDS', majorLock: '24 = Oar', storyScene: 'The van’s mirror-bright CHROMIUM bumper blinds everyone as a rower polishes it with an OAR (24).' },
      { atomicNumber: 25, soundCue: 'MANGANESE Mangoes (Mn)', actionVerb: 'ROLLS', majorLock: '25 = Nail', storyScene: 'Out of the van tumble giant metallic MANGOES (MANGANESE) hammering straight into an iron NAIL (25).' },
      { atomicNumber: 26, soundCue: 'IRON Dumbbell (Fe)', actionVerb: 'CLANGS', majorLock: '26 = Notch', storyScene: 'A towering IRON blacksmith (wearing a FE-rris wheel belt) lifts a dumbbell with a deep NOTCH (26).' },
      { atomicNumber: 27, soundCue: 'COBALT Blue Bolt (Co)', actionVerb: 'ZAPS', majorLock: '27 = Neck', storyScene: 'A blinding deep COBALT-blue lightning BOLT strikes the blacksmith’s NECK (27) without leaving a scratch.' },
      { atomicNumber: 28, soundCue: 'NICKEL Giant Coin (Ni)', actionVerb: 'SPINS', majorLock: '28 = Knife', storyScene: 'Out pops a five-foot silver NICKEL coin spinning smoothly on the tip of a sharp KNIFE (28).' },
      { atomicNumber: 29, soundCue: 'COPPER Penny Cable (Cu)', actionVerb: 'TWISTS', majorLock: '29 = Knob', storyScene: 'Thick braided orange COPPER wire ("See you!" Cu) wraps tightly around the forge’s brass door KNOB (29).' },
      { atomicNumber: 30, soundCue: 'ZINC Kitchen Sink (Zn)', actionVerb: 'DRAINS', majorLock: '30 = Mouse', storyScene: 'Pulling the knob dumps everything into a galvanized metal ZINC kitchen SINK where a tiny MOUSE (30) surfs.' },
    ],
  },
  {
    id: 'ch4-icons',
    title: 'Chapter 4: Iconic Heavy & Precious Elements',
    rangeLabel: 'Ag (47) · Sn (50) · I (53) · W (74) · Pt (78) · Au (79) · Hg (80) · Pb (82) · U (92)',
    setting: 'The Vault of Legends — Tricky Latin Symbols Locked Forever',
    description:
      'Master the most famous heavy elements whose Latin symbols trip everyone up (Ag, Sn, W, Au, Hg, Pb) by fusing exact Major System atomic number images with unforgettable stories.',
    beats: [
      { atomicNumber: 47, soundCue: 'SILVER "A-G" Agent (Ag)', actionVerb: 'GLINTS', majorLock: '47 = Rock', storyScene: 'Secret Agent A-G (SILVER) pulls a gleaming silver sword straight out of a cracked ROCK (47).' },
      { atomicNumber: 50, soundCue: 'TIN "Stannum" Stand (Sn)', actionVerb: 'ROPES', majorLock: '50 = Lasso', storyScene: 'A rattling TIN robot throws a steel LASSO (50) around a giant SN-owman standing on a tin can.' },
      { atomicNumber: 53, soundCue: 'IODINE Eye-Dropper (I)', actionVerb: 'STAINS', majorLock: '53 = Lime', storyScene: 'A giant purple IODINE eye-dropper squeezes deep violet drops onto a bright green LIME (53).' },
      { atomicNumber: 74, soundCue: 'TUNGSTEN "Wolfram" Wolf (W)', actionVerb: 'GLOWS', majorLock: '74 = Car', storyScene: 'A howling tungsten-filament WOLF (W) lights up the headlamps of a roaring sports CAR (74).' },
      { atomicNumber: 78, soundCue: 'PLATINUM Record (Pt)', actionVerb: 'ECHOES', majorLock: '78 = Cave', storyScene: 'A shimmering PLATINUM vinyl record plays thunderous chords inside an echoing crystal CAVE (78).' },
      { atomicNumber: 79, soundCue: 'GOLD "Ay You!" (Au)', actionVerb: 'SHINES', majorLock: '79 = Cap', storyScene: 'A thief yells "A-U! Hey you!" while stuffing solid GOLD bars inside a baseball CAP (79).' },
      { atomicNumber: 80, soundCue: 'MERCURY "Hug" Liquid (Hg)', actionVerb: 'FLOWS', majorLock: '80 = Vase', storyScene: 'Liquid silver MERCURY pours from a glass VASE (80) and tries to HUG (Hg) your boots like a mirror puddle.' },
      { atomicNumber: 82, soundCue: 'LEAD "Plumber" Pipe (Pb)', actionVerb: 'SINKS', majorLock: '82 = Van', storyScene: 'A heavy-lifting PLUMBER (Pb) loads solid LEAD pipes into a sagging delivery VAN (82).' },
      { atomicNumber: 92, soundCue: 'URANIUM Glowing Planet (U)', actionVerb: 'RADIATES', majorLock: '92 = Bone', storyScene: 'A glowing green URANIUM rod spins like a miniature planet around a glowing X-ray BONE (92).' },
    ],
  },
];

// Complete 118-element Periodic Table dataset (atomic number, symbol, name, category, group, period, atomic mass)
export const ALL_118_ELEMENTS: PeriodicElement[] = [
  { number: 1, symbol: 'H', name: 'Hydrogen', category: 'nonmetal', group: 1, period: 1, mass: '1.008' },
  { number: 2, symbol: 'He', name: 'Helium', category: 'noble-gas', group: 18, period: 1, mass: '4.0026' },
  { number: 3, symbol: 'Li', name: 'Lithium', category: 'alkali', group: 1, period: 2, mass: '6.94' },
  { number: 4, symbol: 'Be', name: 'Beryllium', category: 'alkaline-earth', group: 2, period: 2, mass: '9.0122' },
  { number: 5, symbol: 'B', name: 'Boron', category: 'metalloid', group: 13, period: 2, mass: '10.81' },
  { number: 6, symbol: 'C', name: 'Carbon', category: 'nonmetal', group: 14, period: 2, mass: '12.011' },
  { number: 7, symbol: 'N', name: 'Nitrogen', category: 'nonmetal', group: 15, period: 2, mass: '14.007' },
  { number: 8, symbol: 'O', name: 'Oxygen', category: 'nonmetal', group: 16, period: 2, mass: '15.999' },
  { number: 9, symbol: 'F', name: 'Fluorine', category: 'halogen', group: 17, period: 2, mass: '18.998' },
  { number: 10, symbol: 'Ne', name: 'Neon', category: 'noble-gas', group: 18, period: 2, mass: '20.180' },
  { number: 11, symbol: 'Na', name: 'Sodium', category: 'alkali', group: 1, period: 3, mass: '22.990' },
  { number: 12, symbol: 'Mg', name: 'Magnesium', category: 'alkaline-earth', group: 2, period: 3, mass: '24.305' },
  { number: 13, symbol: 'Al', name: 'Aluminum', category: 'post-transition', group: 13, period: 3, mass: '26.982' },
  { number: 14, symbol: 'Si', name: 'Silicon', category: 'metalloid', group: 14, period: 3, mass: '28.085' },
  { number: 15, symbol: 'P', name: 'Phosphorus', category: 'nonmetal', group: 15, period: 3, mass: '30.974' },
  { number: 16, symbol: 'S', name: 'Sulfur', category: 'nonmetal', group: 16, period: 3, mass: '32.06' },
  { number: 17, symbol: 'Cl', name: 'Chlorine', category: 'halogen', group: 17, period: 3, mass: '35.45' },
  { number: 18, symbol: 'Ar', name: 'Argon', category: 'noble-gas', group: 18, period: 3, mass: '39.948' },
  { number: 19, symbol: 'K', name: 'Potassium', category: 'alkali', group: 1, period: 4, mass: '39.098' },
  { number: 20, symbol: 'Ca', name: 'Calcium', category: 'alkaline-earth', group: 2, period: 4, mass: '40.078' },
  { number: 21, symbol: 'Sc', name: 'Scandium', category: 'transition', group: 3, period: 4, mass: '44.956' },
  { number: 22, symbol: 'Ti', name: 'Titanium', category: 'transition', group: 4, period: 4, mass: '47.867' },
  { number: 23, symbol: 'V', name: 'Vanadium', category: 'transition', group: 5, period: 4, mass: '50.942' },
  { number: 24, symbol: 'Cr', name: 'Chromium', category: 'transition', group: 6, period: 4, mass: '51.996' },
  { number: 25, symbol: 'Mn', name: 'Manganese', category: 'transition', group: 7, period: 4, mass: '54.938' },
  { number: 26, symbol: 'Fe', name: 'Iron', category: 'transition', group: 8, period: 4, mass: '55.845' },
  { number: 27, symbol: 'Co', name: 'Cobalt', category: 'transition', group: 9, period: 4, mass: '58.933' },
  { number: 28, symbol: 'Ni', name: 'Nickel', category: 'transition', group: 10, period: 4, mass: '58.693' },
  { number: 29, symbol: 'Cu', name: 'Copper', category: 'transition', group: 11, period: 4, mass: '63.546' },
  { number: 30, symbol: 'Zn', name: 'Zinc', category: 'transition', group: 12, period: 4, mass: '65.38' },
  { number: 31, symbol: 'Ga', name: 'Gallium', category: 'post-transition', group: 13, period: 4, mass: '69.723' },
  { number: 32, symbol: 'Ge', name: 'Germanium', category: 'metalloid', group: 14, period: 4, mass: '72.630' },
  { number: 33, symbol: 'As', name: 'Arsenic', category: 'metalloid', group: 15, period: 4, mass: '74.922' },
  { number: 34, symbol: 'Se', name: 'Selenium', category: 'nonmetal', group: 16, period: 4, mass: '78.971' },
  { number: 35, symbol: 'Br', name: 'Bromine', category: 'halogen', group: 17, period: 4, mass: '79.904' },
  { number: 36, symbol: 'Kr', name: 'Krypton', category: 'noble-gas', group: 18, period: 4, mass: '83.798' },
  { number: 37, symbol: 'Rb', name: 'Rubidium', category: 'alkali', group: 1, period: 5, mass: '85.468' },
  { number: 38, symbol: 'Sr', name: 'Strontium', category: 'alkaline-earth', group: 2, period: 5, mass: '87.62' },
  { number: 39, symbol: 'Y', name: 'Yttrium', category: 'transition', group: 3, period: 5, mass: '88.906' },
  { number: 40, symbol: 'Zr', name: 'Zirconium', category: 'transition', group: 4, period: 5, mass: '91.224' },
  { number: 41, symbol: 'Nb', name: 'Niobium', category: 'transition', group: 5, period: 5, mass: '92.906' },
  { number: 42, symbol: 'Mo', name: 'Molybdenum', category: 'transition', group: 6, period: 5, mass: '95.95' },
  { number: 43, symbol: 'Tc', name: 'Technetium', category: 'transition', group: 7, period: 5, mass: '98' },
  { number: 44, symbol: 'Ru', name: 'Ruthenium', category: 'transition', group: 8, period: 5, mass: '101.07' },
  { number: 45, symbol: 'Rh', name: 'Rhodium', category: 'transition', group: 9, period: 5, mass: '102.91' },
  { number: 46, symbol: 'Pd', name: 'Palladium', category: 'transition', group: 10, period: 5, mass: '106.42' },
  { number: 47, symbol: 'Ag', name: 'Silver', category: 'transition', group: 11, period: 5, mass: '107.87' },
  { number: 48, symbol: 'Cd', name: 'Cadmium', category: 'transition', group: 12, period: 5, mass: '112.41' },
  { number: 49, symbol: 'In', name: 'Indium', category: 'post-transition', group: 13, period: 5, mass: '114.82' },
  { number: 50, symbol: 'Sn', name: 'Tin', category: 'post-transition', group: 14, period: 5, mass: '118.71' },
  { number: 51, symbol: 'Sb', name: 'Antimony', category: 'metalloid', group: 15, period: 5, mass: '121.76' },
  { number: 52, symbol: 'Te', name: 'Tellurium', category: 'metalloid', group: 16, period: 5, mass: '127.60' },
  { number: 53, symbol: 'I', name: 'Iodine', category: 'halogen', group: 17, period: 5, mass: '126.90' },
  { number: 54, symbol: 'Xe', name: 'Xenon', category: 'noble-gas', group: 18, period: 5, mass: '131.29' },
  { number: 55, symbol: 'Cs', name: 'Cesium', category: 'alkali', group: 1, period: 6, mass: '132.91' },
  { number: 56, symbol: 'Ba', name: 'Barium', category: 'alkaline-earth', group: 2, period: 6, mass: '137.33' },
  { number: 57, symbol: 'La', name: 'Lanthanum', category: 'lanthanide', group: 3, period: 9, mass: '138.91' },
  { number: 58, symbol: 'Ce', name: 'Cerium', category: 'lanthanide', group: 4, period: 9, mass: '140.12' },
  { number: 59, symbol: 'Pr', name: 'Praseodymium', category: 'lanthanide', group: 5, period: 9, mass: '140.91' },
  { number: 60, symbol: 'Nd', name: 'Neodymium', category: 'lanthanide', group: 6, period: 9, mass: '144.24' },
  { number: 61, symbol: 'Pm', name: 'Promethium', category: 'lanthanide', group: 7, period: 9, mass: '145' },
  { number: 62, symbol: 'Sm', name: 'Samarium', category: 'lanthanide', group: 8, period: 9, mass: '150.36' },
  { number: 63, symbol: 'Eu', name: 'Europium', category: 'lanthanide', group: 9, period: 9, mass: '151.96' },
  { number: 64, symbol: 'Gd', name: 'Gadolinium', category: 'lanthanide', group: 10, period: 9, mass: '157.25' },
  { number: 65, symbol: 'Tb', name: 'Terbium', category: 'lanthanide', group: 11, period: 9, mass: '158.93' },
  { number: 66, symbol: 'Dy', name: 'Dysprosium', category: 'lanthanide', group: 12, period: 9, mass: '162.50' },
  { number: 67, symbol: 'Ho', name: 'Holmium', category: 'lanthanide', group: 13, period: 9, mass: '164.93' },
  { number: 68, symbol: 'Er', name: 'Erbium', category: 'lanthanide', group: 14, period: 9, mass: '167.26' },
  { number: 69, symbol: 'Tm', name: 'Thulium', category: 'lanthanide', group: 15, period: 9, mass: '168.93' },
  { number: 70, symbol: 'Yb', name: 'Ytterbium', category: 'lanthanide', group: 16, period: 9, mass: '173.05' },
  { number: 71, symbol: 'Lu', name: 'Lutetium', category: 'lanthanide', group: 17, period: 9, mass: '174.97' },
  { number: 72, symbol: 'Hf', name: 'Hafnium', category: 'transition', group: 4, period: 6, mass: '178.49' },
  { number: 73, symbol: 'Ta', name: 'Tantalum', category: 'transition', group: 5, period: 6, mass: '180.95' },
  { number: 74, symbol: 'W', name: 'Tungsten', category: 'transition', group: 6, period: 6, mass: '183.84' },
  { number: 75, symbol: 'Re', name: 'Rhenium', category: 'transition', group: 7, period: 6, mass: '186.21' },
  { number: 76, symbol: 'Os', name: 'Osmium', category: 'transition', group: 8, period: 6, mass: '190.23' },
  { number: 77, symbol: 'Ir', name: 'Iridium', category: 'transition', group: 9, period: 6, mass: '192.22' },
  { number: 78, symbol: 'Pt', name: 'Platinum', category: 'transition', group: 10, period: 6, mass: '195.08' },
  { number: 79, symbol: 'Au', name: 'Gold', category: 'transition', group: 11, period: 6, mass: '196.97' },
  { number: 80, symbol: 'Hg', name: 'Mercury', category: 'transition', group: 12, period: 6, mass: '200.59' },
  { number: 81, symbol: 'Tl', name: 'Thallium', category: 'post-transition', group: 13, period: 6, mass: '204.38' },
  { number: 82, symbol: 'Pb', name: 'Lead', category: 'post-transition', group: 14, period: 6, mass: '207.2' },
  { number: 83, symbol: 'Bi', name: 'Bismuth', category: 'post-transition', group: 15, period: 6, mass: '208.98' },
  { number: 84, symbol: 'Po', name: 'Polonium', category: 'metalloid', group: 16, period: 6, mass: '209' },
  { number: 85, symbol: 'At', name: 'Astatine', category: 'halogen', group: 17, period: 6, mass: '210' },
  { number: 86, symbol: 'Rn', name: 'Radon', category: 'noble-gas', group: 18, period: 6, mass: '222' },
  { number: 87, symbol: 'Fr', name: 'Francium', category: 'alkali', group: 1, period: 7, mass: '223' },
  { number: 88, symbol: 'Ra', name: 'Radium', category: 'alkaline-earth', group: 2, period: 7, mass: '226' },
  { number: 89, symbol: 'Ac', name: 'Actinium', category: 'actinide', group: 3, period: 10, mass: '227' },
  { number: 90, symbol: 'Th', name: 'Thorium', category: 'actinide', group: 4, period: 10, mass: '232.04' },
  { number: 91, symbol: 'Pa', name: 'Protactinium', category: 'actinide', group: 5, period: 10, mass: '231.04' },
  { number: 92, symbol: 'U', name: 'Uranium', category: 'actinide', group: 6, period: 10, mass: '238.03' },
  { number: 93, symbol: 'Np', name: 'Neptunium', category: 'actinide', group: 7, period: 10, mass: '237' },
  { number: 94, symbol: 'Pu', name: 'Plutonium', category: 'actinide', group: 8, period: 10, mass: '244' },
  { number: 95, symbol: 'Am', name: 'Americium', category: 'actinide', group: 9, period: 10, mass: '243' },
  { number: 96, symbol: 'Cm', name: 'Curium', category: 'actinide', group: 10, period: 10, mass: '247' },
  { number: 97, symbol: 'Bk', name: 'Berkelium', category: 'actinide', group: 11, period: 10, mass: '247' },
  { number: 98, symbol: 'Cf', name: 'Californium', category: 'actinide', group: 12, period: 10, mass: '251' },
  { number: 99, symbol: 'Es', name: 'Einsteinium', category: 'actinide', group: 13, period: 10, mass: '252' },
  { number: 100, symbol: 'Fm', name: 'Fermium', category: 'actinide', group: 14, period: 10, mass: '257' },
  { number: 101, symbol: 'Md', name: 'Mendelevium', category: 'actinide', group: 15, period: 10, mass: '258' },
  { number: 102, symbol: 'No', name: 'Nobelium', category: 'actinide', group: 16, period: 10, mass: '259' },
  { number: 103, symbol: 'Lr', name: 'Lawrencium', category: 'actinide', group: 17, period: 10, mass: '266' },
  { number: 104, symbol: 'Rf', name: 'Rutherfordium', category: 'transition', group: 4, period: 7, mass: '267' },
  { number: 105, symbol: 'Db', name: 'Dubnium', category: 'transition', group: 5, period: 7, mass: '268' },
  { number: 106, symbol: 'Sg', name: 'Seaborgium', category: 'transition', group: 6, period: 7, mass: '269' },
  { number: 107, symbol: 'Bh', name: 'Bohrium', category: 'transition', group: 7, period: 7, mass: '270' },
  { number: 108, symbol: 'Hs', name: 'Hassium', category: 'transition', group: 8, period: 7, mass: '277' },
  { number: 109, symbol: 'Mt', name: 'Meitnerium', category: 'transition', group: 9, period: 7, mass: '278' },
  { number: 110, symbol: 'Ds', name: 'Darmstadtium', category: 'transition', group: 10, period: 7, mass: '281' },
  { number: 111, symbol: 'Rg', name: 'Roentgenium', category: 'transition', group: 11, period: 7, mass: '282' },
  { number: 112, symbol: 'Cn', name: 'Copernicium', category: 'transition', group: 12, period: 7, mass: '285' },
  { number: 113, symbol: 'Nh', name: 'Nihonium', category: 'post-transition', group: 13, period: 7, mass: '286' },
  { number: 114, symbol: 'Fl', name: 'Flerovium', category: 'post-transition', group: 14, period: 7, mass: '289' },
  { number: 115, symbol: 'Mc', name: 'Moscovium', category: 'post-transition', group: 15, period: 7, mass: '290' },
  { number: 116, symbol: 'Lv', name: 'Livermorium', category: 'post-transition', group: 16, period: 7, mass: '293' },
  { number: 117, symbol: 'Ts', name: 'Tennessine', category: 'halogen', group: 17, period: 7, mass: '294' },
  { number: 118, symbol: 'Og', name: 'Oganesson', category: 'noble-gas', group: 18, period: 7, mass: '294' },
];

export const ELEMENT_BY_NUMBER: Record<number, PeriodicElement> = Object.fromEntries(
  ALL_118_ELEMENTS.map((el) => [el.number, el]),
);
