/* @layer bridge-wasm @kind logic */
import type { SettleLinks } from '../save-draft';
import { BOTTLE_INDEX_OFFSET } from '../save-fields/save-field-offsets.constants';
import { BOTTLE_OFFSETS } from './save-links.constants';

const holds = (block: Uint8Array, bottle: number): boolean => (block[BOTTLE_OFFSETS[bottle - 1] ?? -1] ?? 0) !== 0;

/**
 * The pause menu's bottle cell follows the bottles, as the cheat console keeps it: no bottle
 * left clears it, and a cell that points at no bottle moves to the first one still held.
 */
const settleBottles: SettleLinks = (block, writes) => {
  if (!writes.some(({ offset }) => BOTTLE_OFFSETS.includes(offset))) return [];
  const before = block[BOTTLE_INDEX_OFFSET];
  if (before === undefined) return [];
  const first = BOTTLE_OFFSETS.findIndex((_, index) => holds(block, index + 1)) + 1;
  const after = holds(block, before) ? before : first;
  return after === before ? [] : [{ offset: BOTTLE_INDEX_OFFSET, before, after }];
};

export { settleBottles };
