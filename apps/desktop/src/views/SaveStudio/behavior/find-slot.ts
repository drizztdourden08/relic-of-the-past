/* @layer renderer-components @kind logic */
import type { FoundSlot, ProfileSlots, SlotRef } from '../SaveStudio.type';

const findSlot = (groups: readonly ProfileSlots[], target: SlotRef | null): FoundSlot | null => {
  if (target === null) return null;
  const group = groups.find(({ profile }) => profile.id === target.profileId);
  const entry = group?.slots.find(({ slot }) => slot === target.slot);
  return group && entry ? { group, entry } : null;
};

export { findSlot };
