/* @layer bridge-wasm @kind logic */
import { BIG_KEY, BOMBABLE, ITEM, NEED_PREFIX, SMALL_KEY } from './route.constants';
import type { Possessions } from './route.type';

interface DoorNeed {
  key: string;
  palace: number;
  kind: string;
}

const readDoorNeed = (need: string): DoorNeed => {
  const [, room, door, palace, kind = ''] = need.split(':');
  return { key: `${room}:${door}`, palace: Number(palace), kind };
};

const isDoorNeed = (need: string): boolean => need.startsWith(NEED_PREFIX.door);

const doorOpens = (need: string, { openDoors, keys, bigKeys, items, deeds }: Possessions): boolean => {
  const { key, palace, kind } = readDoorNeed(need);
  if (deeds === true || openDoors.has(key)) return true;
  if (kind === SMALL_KEY) return (keys.get(palace) ?? 0) > 0;
  if (kind === BIG_KEY) return bigKeys.has(palace);
  return kind === BOMBABLE && items.has(ITEM.bombs);
};

export { doorOpens, isDoorNeed, readDoorNeed };
