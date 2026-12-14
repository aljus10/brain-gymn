import { MAJOR_TWO_DIGIT_PEGS } from './frameworks';

export interface NumberPegCharacter {
  n: number;
  character: string;
  shapeCue: string;
}

export const NUMBER_PEG_CHARACTERS: Record<number, NumberPegCharacter> = {
  2: { n: 2, character: 'White Swan', shapeCue: 'Curved neck shaped like a 2' },
  3: { n: 3, character: 'Golden Trident', shapeCue: 'Three sharp prongs' },
  4: { n: 4, character: 'Racing Sailboat', shapeCue: 'Triangular sail shaped like a 4' },
  5: { n: 5, character: 'Pirate Hook', shapeCue: 'Curved steel hook shaped like a 5' },
  6: { n: 6, character: 'Elephant Trunk', shapeCue: 'Curled trunk looping like a 6' },
  7: { n: 7, character: 'Boomerang', shapeCue: 'Sharp angled arc like a 7' },
  8: { n: 8, character: 'Frosty Snowman', shapeCue: 'Two stacked snowballs like an 8' },
  9: { n: 9, character: 'Floating Balloon', shapeCue: 'Round orb with hanging string like a 9' },
  10: { n: 10, character: 'Bat & Baseball', shapeCue: '1 (bat) beside 0 (ball)' },
  11: { n: 11, character: 'Twin Ski Poles', shapeCue: 'Two parallel poles side by side' },
  12: { n: 12, character: 'Midnight Clock', shapeCue: '12 hours around the dial' },
};

export interface MathStoryFact {
  key: string; // canonical "minxmax" e.g. "7x8"
  a: number;
  b: number;
  product: number;
  actionVerb: string;
  majorPeg: string;
  storyScene: string;
  tricky?: boolean;
}

// High-impact curated vivid stories for the trickiest multiplication facts
export const CURATED_MATH_STORIES: Record<string, MathStoryFact> = {
  '3x7': { key: '3x7', a: 3, b: 7, product: 21, actionVerb: 'SNARES', majorPeg: '21 = Net', storyScene: 'A Golden Trident (3) spears a flying Boomerang (7), tangling both inside a giant glowing fishing NET (21).' },
  '3x8': { key: '3x8', a: 3, b: 8, product: 24, actionVerb: 'ROWS', majorPeg: '24 = Oar', storyScene: 'A Frosty Snowman (8) grabs a Trident (3) and uses it like a giant OAR (24) to paddle across melted ice.' },
  '3x9': { key: '3x9', a: 3, b: 9, product: 27, actionVerb: 'TIES', majorPeg: '27 = Neck', storyScene: 'A Trident (3) pops a Floating Balloon (9) whose curling string wraps tightly around a giraffe’s NECK (27).' },
  '4x6': { key: '4x6', a: 4, b: 6, product: 24, actionVerb: 'PADDLES', majorPeg: '24 = Oar', storyScene: 'An Elephant Trunk (6) pulls a Racing Sailboat (4) forward by flapping a giant wooden OAR (24).' },
  '4x7': { key: '4x7', a: 4, b: 7, product: 28, actionVerb: 'SLICES', majorPeg: '28 = Knife', storyScene: 'A spinning Boomerang (7) carves straight through a Sailboat (4) mast like a blazing steel KNIFE (28).' },
  '4x8': { key: '4x8', a: 4, b: 8, product: 32, actionVerb: 'SAILS', majorPeg: '32 = Moon', storyScene: 'A Frosty Snowman (8) captains a Racing Sailboat (4) right off a wave and lands on the glowing MOON (32).' },
  '4x9': { key: '4x9', a: 4, b: 9, product: 36, actionVerb: 'IGNITES', majorPeg: '36 = Match', storyScene: 'A Sailboat (4) chases a Floating Balloon (9) powered by one giant flaming MATCH (36) on its stern.' },
  '6x6': { key: '6x6', a: 6, b: 6, product: 36, actionVerb: 'STRIKES', majorPeg: '36 = Match', storyScene: 'Two Elephant Trunks (6 × 6) wrestle furiously until they strike sparks like a giant flaming MATCH (36).' },
  '6x7': { key: '6x7', a: 6, b: 7, product: 42, actionVerb: 'CHARGES', majorPeg: '42 = Rhino', storyScene: 'An Elephant Trunk (6) whips a Boomerang (7) straight out into the savanna, lassoing a charging RHINO (42).', tricky: true },
  '6x8': { key: '6x8', a: 6, b: 8, product: 48, actionVerb: 'LIFTS', majorPeg: '48 = Roof', storyScene: 'An Elephant Trunk (6) hoists a giant Frosty Snowman (8) clean onto the icy shingled ROOF (48) of a cabin.', tricky: true },
  '6x9': { key: '6x9', a: 6, b: 9, product: 54, actionVerb: 'HOOKS', majorPeg: '54 = Lure', storyScene: 'An Elephant Trunk (6) catches a floating Balloon (9) with a sparkling rainbow fishing LURE (54).', tricky: true },
  '7x7': { key: '7x7', a: 7, b: 7, product: 49, actionVerb: 'BINDS', majorPeg: '49 = Rope', storyScene: 'Two racing Boomerangs (7 × 7) collide mid-air and braid themselves into a thick golden cowboy ROPE (49).', tricky: true },
  '7x8': { key: '7x8', a: 7, b: 8, product: 56, actionVerb: 'SLICES', majorPeg: '56 = Leash', storyScene: 'A whistling Boomerang (7) slices a Frosty Snowman (8) cleanly, launching a snapping dog LEASH (56) — remember 5-6 = 7×8!', tricky: true },
  '7x9': { key: '7x9', a: 7, b: 9, product: 63, actionVerb: 'SPLATS', majorPeg: '63 = Jam', storyScene: 'A Boomerang (7) pops a giant Floating Balloon (9) filled with sticky purple strawberry JAM (63).', tricky: true },
  '8x8': { key: '8x8', a: 8, b: 8, product: 64, actionVerb: 'CRUSHES', majorPeg: '64 = Chair', storyScene: 'Two chunky Frosty Snowmen (8 × 8) squeeze onto one wooden dining CHAIR (64) until it creaks loudly.', tricky: true },
  '8x9': { key: '8x9', a: 8, b: 9, product: 72, actionVerb: 'FLOATS', majorPeg: '72 = Can', storyScene: 'A Frosty Snowman (8) ties a Balloon (9) to a rattling tin CAN (72) and floats over the rooftops.', tricky: true },
  '9x9': { key: '9x9', a: 9, b: 9, product: 81, actionVerb: 'STOMPS', majorPeg: '81 = Foot', storyScene: 'Two Floating Balloons (9 × 9) lift a comical giant cartoon FOOT (81) bouncing down the boulevard.', tricky: true },
  '6x12': { key: '6x12', a: 6, b: 12, product: 72, actionVerb: 'CRUSHES', majorPeg: '72 = Can', storyScene: 'An Elephant Trunk (6) swings a Midnight Clock (12) like a pendulum, smashing a giant soda CAN (72).', tricky: true },
  '7x12': { key: '7x12', a: 7, b: 12, product: 84, actionVerb: 'BLAZES', majorPeg: '84 = Fire', storyScene: 'A Boomerang (7) whacks a Midnight Clock (12) so fast the spinning hands burst into bright FIRE (84).', tricky: true },
  '8x12': { key: '8x12', a: 8, b: 12, product: 96, actionVerb: 'MELTS', majorPeg: '96 = Beach', storyScene: 'A Frosty Snowman (8) stares at a Midnight Clock (12) and suddenly teleports onto a sunny tropical BEACH (96).', tricky: true },
  '9x12': { key: '9x12', a: 9, b: 12, product: 108, actionVerb: 'SOARS', majorPeg: '108 = Dice + Ivy', storyScene: 'A Floating Balloon (9) carries a Midnight Clock (12) straight through a giant DICE (10) wrapped in IVY (8) → 108.', tricky: true },
  '11x11': { key: '11x11', a: 11, b: 11, product: 121, actionVerb: 'RACES', majorPeg: '121 = Tin + Tie', storyScene: 'Two pairs of Twin Ski Poles (11 × 11) ski down a TIN (12) ramp wearing a fluttering red TIE (1) → 121.', tricky: true },
  '11x12': { key: '11x12', a: 11, b: 12, product: 132, actionVerb: 'CHIMES', majorPeg: '132 = Team + Noah', storyScene: 'Twin Ski Poles (11) stab a Midnight Clock (12) right as a hockey TEAM (13) scores past NOAH (2) → 132.', tricky: true },
  '12x12': { key: '12x12', a: 12, b: 12, product: 144, actionVerb: 'THUNDERS', majorPeg: '144 = Tire + Rye', storyScene: 'Two giant Midnight Clocks (12 × 12) roll together like monster TIREs (14) crushing a field of RYE (4) → 144.', tricky: true },
};

export function getMathStoryFact(rawA: number, rawB: number): MathStoryFact {
  const a = Math.min(rawA, rawB);
  const b = Math.max(rawA, rawB);
  const key = `${a}x${b}`;
  if (CURATED_MATH_STORIES[key]) return CURATED_MATH_STORIES[key];

  const product = a * b;
  const charA = NUMBER_PEG_CHARACTERS[a] || { n: a, character: `Peg ${a}`, shapeCue: '' };
  const charB = NUMBER_PEG_CHARACTERS[b] || { n: b, character: `Peg ${b}`, shapeCue: '' };
  const pStr = String(product).padStart(2, '0');
  const pegWord =
    product < 100
      ? MAJOR_TWO_DIGIT_PEGS[pStr] || String(product)
      : `${MAJOR_TWO_DIGIT_PEGS[String(Math.floor(product / 10))] || Math.floor(product / 10)} + ${MAJOR_TWO_DIGIT_PEGS['0' + (product % 10)] || (product % 10)}`;

  return {
    key,
    a,
    b,
    product,
    actionVerb: 'COLLIDES',
    majorPeg: `${product} = ${pegWord}`,
    storyScene: `Picture a giant ${charA.character} (${a}) colliding dramatically with a ${charB.character} (${b}), catapulting a bright ${pegWord} (${product}) across the floor!`,
  };
}

export const TRICKY_MATH_DECK: MathStoryFact[] = Object.values(CURATED_MATH_STORIES).filter((f) => f.tricky);
