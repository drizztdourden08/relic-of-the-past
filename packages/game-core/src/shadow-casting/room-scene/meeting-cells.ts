/* @layer bridge-wasm @kind logic */
import { LOWEST_LEDGE, ROOM_TILES, WALL_FOOT } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';

const meetingCells = ({ tiles, isStanding }: RoomLevels): Uint8Array => Uint8Array.from(tiles, (tile, cell) => {
  if (typeof tile !== 'number' || isStanding[cell] === 1) return 0;
  const col = cell % ROOM_TILES, row = Math.floor(cell / ROOM_TILES);
  for (let y = Math.max(0, row - WALL_FOOT); y <= Math.min(ROOM_TILES - 1, row + WALL_FOOT); y += 1) {
    for (let x = Math.max(0, col - WALL_FOOT); x <= Math.min(ROOM_TILES - 1, col + WALL_FOOT); x += 1) {
      const at = y * ROOM_TILES + x, other = tiles[at];
      if (other === 'cliff' || (typeof other === 'number' && isStanding[at] !== 1 && Math.abs(other - tile) >= LOWEST_LEDGE)) return 1;
    }
  }
  return 0;
});

export { meetingCells };
