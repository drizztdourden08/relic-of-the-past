/* @layer bridge-wasm @kind logic */
import { SCREEN_TILES } from '../../core-frame/core-frame.constants';
import { WAY_KINDS } from './joined-rooms.constants';
import { SIDES } from './open-ways.constants';
import type { RoomWay } from './joined-rooms.type';

const openWays = (kinds: Uint8Array): readonly RoomWay[] => {
  const isKind = (kind = 0): boolean => kind >= WAY_KINDS.first && kind < WAY_KINDS.end && kind !== WAY_KINDS.outside;
  const isWay = (cell: number): boolean => isKind(kinds[cell]) || isKind(kinds[cell + SCREEN_TILES * SCREEN_TILES]);
  const ways: RoomWay[] = [];
  for (const { at } of SIDES) {
    for (let along = 0; along < SCREEN_TILES; along += 1) {
      if (!isWay(at(along, 0))) continue;
      const cells = [at(along, 0)];
      let deep = 1;
      while (deep < SCREEN_TILES && isWay(at(along, deep))) cells.push(at(along, deep++));
      if (deep < SCREEN_TILES) ways.push({ cells, before: [at(along, deep)] });
    }
  }
  return ways;
};

export { openWays };
