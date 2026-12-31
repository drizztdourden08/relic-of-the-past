/* @layer shared-game @kind constants */
import { MAX_HEART_CAP, PIECES_PER_HEART, STARTING_HEARTS } from '../world/difficulty/difficulty';
import type { ItemKey } from '../world/item-ids';
import type { ItemLadder, LadderName } from './kept-items.type';

const LADDER_OF: Readonly<Record<LadderName, ItemLadder>> = {
  sword: { progressive: ['item-079'], rungs: [['item-074', 'item-001'], ['item-002'], ['item-003'], ['item-004']] },
  glove: { progressive: ['item-082'], rungs: [['item-028'], ['item-029']] },
  mail: { progressive: ['item-081'], rungs: [['item-035'], ['item-036']] },
  bow: { progressive: ['item-083', 'item-172'], rungs: [['item-012'], ['item-060']] },
  flute: { progressive: ['item-179'], rungs: [['item-021'], ['item-075']] },
};

const LADDER_NAMES: readonly LadderName[] = ['sword', 'glove', 'mail', 'bow', 'flute'];

const SINGLE_ITEMS: ReadonlySet<ItemKey> = new Set<ItemKey>([
  'item-008', 'item-009', 'item-010', 'item-011', 'item-013', 'item-014', 'item-016', 'item-017', 'item-018', 'item-019',
  'item-020', 'item-022', 'item-025', 'item-026', 'item-027', 'item-030', 'item-031', 'item-032', 'item-034', 'item-043',
  'item-056', 'item-057', 'item-058', 'item-076',
  'item-084', 'item-085', 'item-086', 'item-087', 'item-088', 'item-089', 'item-090', 'item-091', 'item-092', 'item-093',
  'item-094', 'item-095',
  'item-112', 'item-113', 'item-114', 'item-115', 'item-116', 'item-117', 'item-118',
]);

const COVERED_BY: Readonly<Partial<Record<ItemKey, ItemKey>>> = { 'item-013': 'item-043' };

const BOTTLES: ReadonlySet<ItemKey> = new Set<ItemKey>([
  'item-023', 'item-044', 'item-045', 'item-046', 'item-061', 'item-062', 'item-073',
]);
const MOST_BOTTLES = 4;

const TRIFORCE_PIECE: ItemKey = 'item-174';
const MOST_PIECES = 99;

const HEART_ITEMS: ReadonlyMap<ItemKey, number> = new Map<ItemKey, number>([
  ['item-024', 1], ['item-039', PIECES_PER_HEART], ['item-063', PIECES_PER_HEART], ['item-064', PIECES_PER_HEART],
]);
const FIRST_HEART_PIECES = STARTING_HEARTS * PIECES_PER_HEART;
const MOST_HEART_PIECES = MAX_HEART_CAP * PIECES_PER_HEART;

export {
  BOTTLES, COVERED_BY, FIRST_HEART_PIECES, HEART_ITEMS, LADDER_NAMES, LADDER_OF, MOST_BOTTLES, MOST_HEART_PIECES, MOST_PIECES, SINGLE_ITEMS,
  TRIFORCE_PIECE,
};
