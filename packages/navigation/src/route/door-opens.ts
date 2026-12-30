/* @layer bridge-wasm @kind logic */
import { valueOr } from './value-or';
import type { DoorNeed } from './door-need.type';
import { lockKind } from './lock-kind';
import { BIG_KEY, ONE_SIDED, SMALL_KEY, WALL_BREAKERS } from './route.constants';
import type { Possessions } from './route.type';

const doorOpens = (door: DoorNeed, has: Possessions): boolean => {
  const { key, palace } = door;
  const { openDoors, keys, bigKeys, items, deeds } = has;
  const kind = lockKind(door, has);
  if (deeds === true || kind === ONE_SIDED || openDoors.has(key)) return true;
  if (kind === SMALL_KEY) return valueOr(keys, palace) > 0;
  if (kind === BIG_KEY) return bigKeys.has(palace);
  return WALL_BREAKERS[kind]?.some((item) => items.has(item)) === true;
};

export { doorOpens };
