/* @layer shared-game @kind logic */
import type { SlotAssignments, SlotPlacement } from './pause.type';
import { placeAssignment } from './place-assignment';

const placeCancel = (placement: Omit<SlotPlacement, 'target'>): SlotAssignments | null => {
  const { assignments, slot } = placement;
  const held = assignments[slot]?.kind;
  const others = Object.entries(assignments).filter(([, { kind }]) => kind !== 'cancel');
  if (held === 'sword') return Object.fromEntries(others);
  const isWithSword = others.length === Object.keys(assignments).length;
  return placeAssignment({ ...placement, target: { kind: isWithSword && held === 'action' ? 'sword' : 'cancel' } });
};

export { placeCancel };
