/* @layer shared-hud @kind constants */
import type { HudVariableDef } from './variables.type';

const SLOT_VARIABLE_LIMIT = 16;

const SLOT_NUMBERS: readonly number[] = Array.from({ length: SLOT_VARIABLE_LIMIT }, (_, at) => at + 1);

const SLOT_VARIABLES: readonly HudVariableDef[] = SLOT_NUMBERS.flatMap((slot) => [
  { name: `slot_${slot}_amount`, note: { key: 'hud:variable.amount.note' } as const },
  { name: `slot_${slot}_has_amount`, note: { key: 'hud:variable.has-amount.note' } as const },
  { name: `slot_${slot}_action`, note: { key: 'hud:variable.action.note' } as const },
  { name: `slot_${slot}_filled`, note: { key: 'hud:variable.slot-filled.note' } as const },
]);

const NOTHING_ON_SLOTS: Readonly<Record<string, number>> = Object.fromEntries(SLOT_VARIABLES.map(({ name }) => [name, 0]));

export { NOTHING_ON_SLOTS, SLOT_VARIABLES, SLOT_VARIABLE_LIMIT };
