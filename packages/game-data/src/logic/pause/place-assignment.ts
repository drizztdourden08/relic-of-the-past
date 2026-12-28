/* @layer shared-game @kind logic */
import type { SlotAssignment, SlotIndex } from '../../controls/scheme';
import type { SlotAssignments, SlotPlacement } from './pause.type';
import { sameAssignment } from './same-assignment';

const isFree = (assignment: SlotAssignment | undefined): boolean => !assignment || assignment.kind === 'none';

const keepsAButton = (assignment: SlotAssignment): boolean => assignment.kind === 'sword' || assignment.kind === 'action';

const placeAssignment = ({ assignments, slot, target, slots }: SlotPlacement): SlotAssignments | null => {
  const from = Object.keys(assignments).map(Number)
    .filter((index) => index !== slot && sameAssignment(assignments[index], target));
  const kept = Object.entries(assignments).filter(([index]) => !from.includes(Number(index)));
  const next: Record<SlotIndex, SlotAssignment> = { ...Object.fromEntries(kept), [slot]: target };
  const held = assignments[slot];
  if (!held || isFree(held) || sameAssignment(held, target)) return next;
  const origin = from.find((index) => slots.includes(index));
  if (origin !== undefined) return { ...next, [origin]: held };
  if (!keepsAButton(held)) return next;
  const free = slots.find((index) => index !== slot && isFree(next[index]));
  return free === undefined ? null : { ...next, [free]: held };
};

export { placeAssignment };
