/* @layer renderer-hud @kind logic */
import type { SlotAssignment } from '@rotp/game-data';

const sameTarget = (a: SlotAssignment | undefined, b: SlotAssignment): boolean => {
  if (!a || a.kind !== b.kind) return false;
  return a.kind !== 'item' || b.kind !== 'item' || a.hudItem === b.hudItem;
};

export { sameTarget };
