/* @layer bridge-wasm @kind logic */
import { ROOM_TILES } from './room-scene.constants';
import type { Ledge, RoomLevels } from './room-scene.type';

const ledgeRims = (ledges: readonly Ledge[], { tiles, isStanding }: RoomLevels): Map<number, number> => new Map(ledges.flatMap(({ cell, high }) => {
  const beside = [1, -1, ROOM_TILES, -ROOM_TILES].flatMap((step) => {
    const level = tiles[cell + step];
    return typeof level === 'number' && isStanding[cell + step] !== 1 ? [level] : [];
  });
  return beside.length > 0 && beside.every((level) => level === high) ? [[cell, high] as const] : [];
}));

export { ledgeRims };
