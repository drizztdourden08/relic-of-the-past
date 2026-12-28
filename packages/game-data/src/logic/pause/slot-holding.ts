/* @layer shared-game @kind logic */
import type { SlotAssignment, SlotIndex } from '../../controls/scheme';
import type { SlotAssignments } from './pause.type';
import { sameAssignment } from './same-assignment';

const slotHolding = (
  slots: readonly { index: SlotIndex }[], assignments: SlotAssignments, target: SlotAssignment,
): SlotIndex | null => slots.find(({ index }) => sameAssignment(assignments[index], target))?.index ?? null;

export { slotHolding };
