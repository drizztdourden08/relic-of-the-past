/* @layer shared-game @kind logic */
import type { SlotIndex } from '../../controls/scheme';
import type { SlotAssignments } from './pause.type';
import { keepsAButton } from './keeps-a-button';

const takeOffAssignment = (assignments: SlotAssignments, slot: SlotIndex): SlotAssignments | null => {
  const { [slot]: held, ...rest } = assignments;
  return held && keepsAButton(held) ? null : rest;
};

export { takeOffAssignment };
