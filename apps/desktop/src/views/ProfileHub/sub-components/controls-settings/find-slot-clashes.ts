/* @layer renderer-components @kind logic */
import type { BindingSlot, VerbBindings } from '@drizztdourden08/brock-input';
import type { FunctionMapping } from '@rotp/features';
import { NONE_BINDING } from './none-binding.constants';
import { sameInput } from './same-input';
import { GAMEPLAY_VERBS } from './slot-clashes.constants';
import type { SlotClash } from './slot-clashes.type';

const findSlotClashes = (
  slots: readonly BindingSlot[],
  verbs: VerbBindings,
  functions: readonly FunctionMapping[],
): SlotClash[] => slots.flatMap((slot): SlotClash[] => [
  ...GAMEPLAY_VERBS
    .filter((id) => sameInput(slot.binding, verbs[id] ?? NONE_BINDING))
    .map((id) => ({ slot, other: { kind: 'verb' as const, id } })),
  ...functions
    .filter((mapping) => sameInput(slot.binding, mapping.binding))
    .map((mapping) => ({ slot, other: { kind: 'function' as const, action: mapping.action } })),
]);

export { findSlotClashes };
