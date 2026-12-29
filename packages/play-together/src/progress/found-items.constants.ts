/* @layer shared-together @kind constants */
import type { FoundLevels } from './found-items.type';
import { PLACE } from './progress.constants';

const FOUND_LEVELS: readonly FoundLevels[] = [
  { at: PLACE.sword, items: [73, 1, 2, 3] },
  { at: PLACE.shield, items: [4, 5, 6] },
  { at: PLACE.gloves, items: [27, 28] },
  { at: PLACE.mail, items: [34, 35] },
  { at: PLACE.bow, items: [11, 59] },
  { at: PLACE.ocarina, items: [20, 74] },
  { at: PLACE.shovel, items: [19] },
  { at: PLACE.mushroom, items: [41] },
  { at: PLACE.powder, items: [13] },
  { at: PLACE.magicLimit, items: [null, 78, 78] },
  { at: 0x341, items: [12, 42] },
  { at: 0x342, items: [10] },
  { at: 0x345, items: [7] },
  { at: 0x346, items: [8] },
  { at: 0x347, items: [15] },
  { at: 0x348, items: [16] },
  { at: 0x349, items: [17] },
  { at: 0x34a, items: [18] },
  { at: 0x34b, items: [9] },
  { at: 0x34d, items: [33] },
  { at: 0x34e, items: [29] },
  { at: 0x350, items: [21] },
  { at: 0x351, items: [24] },
  { at: 0x352, items: [25] },
  { at: 0x353, items: [26, 26] },
  { at: 0x355, items: [75] },
  { at: 0x356, items: [30] },
  { at: 0x357, items: [31] },
];

const FOUND_BITS: readonly { first: number; last: number; items: readonly number[] }[] = [
  { first: 0x364, last: 0x365, items: [37] },
  { first: 0x366, last: 0x367, items: [50] },
  { first: 0x368, last: 0x369, items: [51] },
  { first: 0x374, last: 0x374, items: [56, 57, 55] },
  { first: 0x37a, last: 0x37a, items: [32] },
];

const FOUND_KEY = { first: 0x37c, last: 0x38b, item: 36 } as const;
const FOUND_HEART = { piece: 23, container: 38, pieces: 4 } as const;
const FOUND_BOTTLE = 22;

export { FOUND_BITS, FOUND_BOTTLE, FOUND_HEART, FOUND_KEY, FOUND_LEVELS };
