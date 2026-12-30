/* @layer shared-input @kind logic */
import type { SlotAssignment, SlotIndex } from '@rotp/game-data';
import type { HeldAssignments } from './default-assignments.type';

const itemOf = (assignment: SlotAssignment | undefined): number | null => (assignment?.kind === 'item' ? assignment.hudItem : null);

const withOneItem = (assignments: HeldAssignments, before: HeldAssignments = {}): Record<SlotIndex, SlotAssignment> => {
  const items = Object.keys(assignments).map(Number).filter((slot) => itemOf(assignments[slot]) !== null);
  const kept = items.find((slot) => itemOf(assignments[slot]) !== itemOf(before[slot])) ?? items[0];
  return Object.fromEntries(Object.entries(assignments).map(([slot, assignment]) => (
    assignment.kind === 'item' && Number(slot) !== kept ? [slot, { kind: 'none' }] : [slot, assignment]
  )));
};

export { withOneItem };
