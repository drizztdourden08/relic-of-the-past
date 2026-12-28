/* @layer shared-hud @kind logic */
import { NOTHING_ON_SLOTS, SLOT_VARIABLE_LIMIT } from './slot-variables-table.constants';
import type { HudSlotSource } from './variables.type';

const named = ({ slot }: HudSlotSource): boolean => slot >= 1 && slot <= SLOT_VARIABLE_LIMIT;

const numbersOf = ({ slot, amount, action, filled }: HudSlotSource): [string, number][] => [
  [`slot_${slot}_amount`, amount ?? 0],
  [`slot_${slot}_has_amount`, amount === null ? 0 : 1],
  [`slot_${slot}_action`, action ? 1 : 0],
  [`slot_${slot}_filled`, filled ? 1 : 0],
];

const hudSlotScope = (held: readonly HudSlotSource[]): Record<string, number> => ({
  ...NOTHING_ON_SLOTS,
  ...Object.fromEntries(held.filter(named).flatMap(numbersOf)),
});

export { hudSlotScope };
