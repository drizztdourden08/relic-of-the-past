/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { doorNeed } from './door-need';
import { lockKind } from './lock-kind';
import { DOOR_COST, EVENT_COST, KEY_COST, NEED_COST, NEED_PREFIX, SMALL_KEY, TRICK_COST } from './route.constants';
import type { Possessions } from './route.type';

const partCost = (need: string, has: Possessions): number => {
  const { openDoors, done } = has;
  const door = doorNeed(need);
  if (door) {
    if (openDoors.has(door.key)) return 0;
    return lockKind(door, has) === SMALL_KEY ? KEY_COST : DOOR_COST;
  }
  if (need.startsWith(NEED_PREFIX.event)) return done.has(need.slice(NEED_PREFIX.event.length) as CheckId) ? 0 : EVENT_COST;
  if (need.startsWith(NEED_PREFIX.trick)) return TRICK_COST;
  return NEED_COST[need] ?? 0;
};

const needCost = (need: string, has: Possessions): number => need.split('+').reduce((sum, part) => sum + partCost(part, has), 0);

export { needCost };
