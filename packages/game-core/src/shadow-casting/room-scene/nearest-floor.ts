/* @layer bridge-wasm @kind logic */
import { FLOOR_LOOK, ROOM_TILES } from './room-scene.constants';
import type { RoomFloors } from './room-scene.type';

const nearestFloor = ({ shown }: RoomFloors, cell: number): number => {
  const col = cell % ROOM_TILES, row = Math.floor(cell / ROOM_TILES);
  let best = 0, least = Infinity;
  for (let down = -FLOOR_LOOK; down <= FLOOR_LOOK; down += 1) {
    for (let across = -FLOOR_LOOK; across <= FLOOR_LOOK; across += 1) {
      const far = across * across + down * down - (down > 0 ? 1 : 0);
      const isInside = col + across >= 0 && col + across < ROOM_TILES && row + down >= 0 && row + down < ROOM_TILES;
      const level = isInside ? shown[(row + down) * ROOM_TILES + col + across] : null;
      if (typeof level !== 'number' || far >= least) continue;
      best = level;
      least = far;
    }
  }
  return best;
};

export { nearestFloor };
