/* @layer bridge-wasm @kind logic */
import { valueOr } from './value-or';
import type { DoorNeed } from './door-need.type';
import { BIG_KEY, BOMBABLE, ITEM, ONE_SIDED, SMALL_KEY } from './route.constants';
import type { Possessions } from './route.type';

const doorOpens = ({ key, palace, kind }: DoorNeed, { openDoors, keys, bigKeys, items, deeds }: Possessions): boolean => {
  if (deeds === true || kind === ONE_SIDED || openDoors.has(key)) return true;
  if (kind === SMALL_KEY) return valueOr(keys, palace) > 0;
  if (kind === BIG_KEY) return bigKeys.has(palace);
  return kind === BOMBABLE && items.has(ITEM.bombs);
};

export { doorOpens };
