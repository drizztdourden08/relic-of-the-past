/* @layer renderer-hud @kind logic */
import { slotHolding } from '@rotp/game-data';
import { slotTargetOf } from './slot-target-of';
import type { MenuGame } from './menu-data.type';

const slotOf = ({ slots, assignments }: MenuGame, list: string, entry: string): number => {
  const target = slotTargetOf(list, entry);
  return target ? slotHolding(slots, assignments, target) ?? 0 : 0;
};

export { slotOf };
