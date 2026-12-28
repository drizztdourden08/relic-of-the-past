/* @layer shared-input @kind logic */
import { defaultRoles } from './default-roles';
import { homeSlots } from './home-slots';
import { playSlots } from './play-slots';
import type { SlotAssignment, SlotIndex } from '@rotp/game-data';
import type { DefaultSource } from './default-assignments.type';

const defaultAssignments = ({ bindings, mappings, item }: DefaultSource): Record<SlotIndex, SlotAssignment> => {
  const roles = defaultRoles(item);
  const slots = playSlots(bindings);
  const homes = homeSlots(roles, mappings, slots);
  const taken = [...homes.values()];
  const spare = slots.filter((slot) => !taken.includes(slot));
  const placed: Record<SlotIndex, SlotAssignment> = {};
  for (const role of roles) {
    const slot = homes.get(role) ?? spare.shift();
    if (slot) placed[slot.index] = role.assignment;
  }
  return placed;
};

export { defaultAssignments };
