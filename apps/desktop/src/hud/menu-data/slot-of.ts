/* @layer renderer-hud @kind logic */
import { sameAssignment } from '@rotp/game-data';
import { slotTargetOf } from './slot-target-of';
import type { MenuGame } from './menu-data.type';

const slotOf = ({ slots, assignments }: MenuGame, list: string, entry: string): number => {
  const target = slotTargetOf(list, entry);
  if (!target) return 0;
  return slots.find(({ index }) => sameAssignment(assignments[index], target))?.index ?? 0;
};

export { slotOf };
