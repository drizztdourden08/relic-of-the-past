/* @layer shared-game @kind logic */
import type { SlotAssignment } from '../../controls/scheme';

const sameAssignment = (held: SlotAssignment | undefined, target: SlotAssignment): boolean => {
  if (held?.kind !== target.kind) return false;
  return held.kind !== 'item' || target.kind !== 'item' || held.hudItem === target.hudItem;
};

export { sameAssignment };
