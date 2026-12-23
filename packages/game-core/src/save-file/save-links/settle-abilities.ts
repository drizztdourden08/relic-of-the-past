/* @layer bridge-wasm @kind logic */
import type { SettleLinks } from '../save-draft';
import { ABILITY_OFFSET } from '../save-fields/save-field-offsets.constants';
import { ABILITY_LINKS } from './save-links.constants';

const maskOf = (offset: number): number => ABILITY_LINKS.find((link) => link.offset === offset)?.mask ?? 0;

/**
 * The game sets an ability bit when it grants gloves, boots or flippers, and the cheat console
 * clears it when the gear goes. A draft that writes one of those bytes gets the same bit.
 */
const settleAbilities: SettleLinks = (block, writes) => {
  const before = block[ABILITY_OFFSET];
  if (before === undefined) return [];
  const after = writes.reduce((flags, write) => {
    const mask = maskOf(write.offset);
    return write.after === 0 ? flags & ~mask : flags | mask;
  }, before);
  return after === before ? [] : [{ offset: ABILITY_OFFSET, before, after }];
};

export { settleAbilities };
