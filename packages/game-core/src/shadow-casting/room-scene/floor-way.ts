/* @layer bridge-wasm @kind logic */
import { ROOM_TILES } from './room-scene.constants';
import type { RoomLevels, Way } from './room-scene.type';

const floorWay = (group: readonly number[], { isWall }: RoomLevels): Way => {
  const [first = 0] = group, last = group.at(-1) ?? first, isAcross = last - first < ROOM_TILES;
  const ways: readonly [Way, Way] = isAcross ? [[0, 1], [0, -1]] : [[1, 0], [-1, 0]];
  const awayOf = ([across, down]: Way): number => {
    let away = 1;
    while (away < ROOM_TILES && isWall[first + (across + down * ROOM_TILES) * away] === 1) away += 1;
    return away;
  };
  return awayOf(ways[0]) <= awayOf(ways[1]) ? ways[0] : ways[1];
};

export { floorWay };
