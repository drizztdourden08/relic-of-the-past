/* @layer bridge-wasm @kind logic */
import type { SimDoor } from '../simulation/types/interactable.type';
import { isLockedDoor } from './is-locked-door';

const keyOf = ({ direction, tiles, cellLock }: SimDoor): string =>
  `${cellLock ? 'cell' : direction}:${tiles[0]?.row ?? 0}:${tiles[0]?.col ?? 0}`;

const rankOf = (door: SimDoor): number => {
  if (isLockedDoor(door)) return 0;
  return door.opened ? 1 : 2;
};

const doorSet = (doors: readonly SimDoor[]): SimDoor[] => {
  const kept = new Map<string, SimDoor>();
  for (const door of doors) {
    const held = kept.get(keyOf(door));
    if (!held || rankOf(door) < rankOf(held)) kept.set(keyOf(door), door);
  }
  return [...kept.values()];
};

export { doorSet };
