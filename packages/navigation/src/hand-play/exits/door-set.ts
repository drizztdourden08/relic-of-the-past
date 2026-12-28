/* @layer bridge-wasm @kind logic */
import type { SimDoor } from '../../simulation/types/interactable.type';
import { doorKey } from './door-key';

const rankOf = ({ opened, kind }: SimDoor): number => {
  if (!opened && kind !== 'normal') return 0;
  return opened ? 1 : 2;
};

const doorSet = (doors: readonly SimDoor[]): SimDoor[] => {
  const kept = new Map<string, SimDoor>();
  for (const door of doors) {
    const held = kept.get(doorKey(door));
    if (!held || rankOf(door) < rankOf(held)) kept.set(doorKey(door), door);
  }
  return [...kept.values()];
};

export { doorSet };
