/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { isDoorNeed, readDoorNeed } from './door-need';
import { DOOR_COST, EVENT_COST, KEY_COST, NEED_COST, NEED_PREFIX, SMALL_KEY } from './route.constants';
import type { Possessions } from './route.type';

const oneCost = (need: string, { openDoors, done }: Possessions): number => {
  if (isDoorNeed(need)) {
    const { key, kind } = readDoorNeed(need);
    if (openDoors.has(key)) return 0;
    return kind === SMALL_KEY ? KEY_COST : DOOR_COST;
  }
  if (need.startsWith(NEED_PREFIX.event)) return done.has(need.slice(NEED_PREFIX.event.length) as CheckId) ? 0 : EVENT_COST;
  return NEED_COST[need] ?? 0;
};

const needCost = (need: string, has: Possessions): number => need.split('+').reduce((sum, part) => sum + oneCost(part, has), 0);

export { needCost };
