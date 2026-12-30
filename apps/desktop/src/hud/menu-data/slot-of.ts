/* @layer renderer-hud @kind logic */
import { slotHolding } from '@rotp/game-data';
import { slotTargetOf } from './slot-target-of';
import type { MenuGame } from './menu-data.type';

const slotOf = ({ slots, assignments }: MenuGame, list: string, entry: string): number => {
  const target = slotTargetOf(list, entry);
  if (!target) return 0;
  const own = slotHolding(slots, assignments, target);
  if (own !== null || target.kind !== 'cancel') return own ?? 0;
  return slotHolding(slots, assignments, { kind: 'sword' }) ?? 0;
};

export { slotOf };
