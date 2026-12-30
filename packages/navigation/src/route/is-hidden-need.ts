/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { doorNeed } from './door-need';
import { PUSHED_GRAVE } from './hidden-way.constants';
import { BOMBED_FLOOR, NEED_PREFIX, WALL_BREAKERS } from './route.constants';
import type { Possessions } from './route.type';

const isHiddenNeed = (need: string, { openDoors, done }: Possessions): boolean => {
  if (need === BOMBED_FLOOR || need === PUSHED_GRAVE) return true;
  const door = doorNeed(need);
  if (door) return door.kind in WALL_BREAKERS &&!openDoors.has(door.key);
  return need.startsWith(NEED_PREFIX.event) && !done.has(need.slice(NEED_PREFIX.event.length) as CheckId);
};

export { isHiddenNeed };
