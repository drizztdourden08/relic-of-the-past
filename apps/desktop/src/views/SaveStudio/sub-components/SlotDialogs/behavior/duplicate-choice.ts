/* @layer renderer-components @kind logic */
import type { ProfileSlots, SlotEntry, SlotRef } from '../../../SaveStudio.type';

const startProfileOf = (writable: readonly ProfileSlots[], source: SlotRef): string | null => (
  (writable.find(({ profile }) => profile.id === source.profileId) ?? writable[0])?.profile.id ?? null
);

const targetsOf = (group: ProfileSlots | null, source: SlotRef): readonly SlotEntry[] => {
  if (group === null) return [];
  const isSource = group.profile.id === source.profileId;
  return group.slots.filter(({ slot }) => !isSource || slot !== source.slot);
};

const chosenOf = (targets: readonly SlotEntry[], picked: string | null): SlotEntry | null => (
  targets.find(({ slot }) => String(slot) === picked) ?? targets.find(({ status }) => status === 'empty') ?? targets[0] ?? null
);

const duplicateChoice = { startProfileOf, targetsOf, chosenOf };

export { duplicateChoice };
