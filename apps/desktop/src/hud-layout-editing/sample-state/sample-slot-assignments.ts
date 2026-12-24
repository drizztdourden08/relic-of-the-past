/* @layer renderer-components @kind logic */
import { NO_ASSIGNMENT } from '@rotp/hud';
import { ACTION_AT, SAMPLE_ITEM_POOL, SWORD_AT } from './sample-state.constants';
import type { ModernSlot, SlotAssignment, SlotIndex } from '@rotp/game-data';

const itemFor = (order: number): SlotAssignment => {
  const at = order - Number(order > SWORD_AT) - Number(order > ACTION_AT);
  const hudItem = SAMPLE_ITEM_POOL[at];
  return hudItem === undefined ? NO_ASSIGNMENT : { kind: 'item', hudItem };
};

const sampleSlotAssignments = (
  slots: readonly ModernSlot[], isEmptyHanded: boolean,
): Readonly<Record<SlotIndex, SlotAssignment>> => Object.fromEntries(slots.map((slot, order) => {
  if (order === ACTION_AT) return [slot.index, { kind: 'action' }];
  if (isEmptyHanded) return [slot.index, NO_ASSIGNMENT];
  return [slot.index, order === SWORD_AT ? { kind: 'sword' } : itemFor(order)];
}));

export { sampleSlotAssignments };
