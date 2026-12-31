/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { FLOOR_LOOK, ROOM_TILES, STANDING_HEIGHT, WALL_BLEND } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';

const levelsBeside = ({ tiles, isRoof, isStanding }: RoomLevels): Float32Array => {
  const floorOf = (col: number, row: number): number | null => {
    const cell = row * ROOM_TILES + col, tile = tiles[cell];
    if (col < 0 || row < 0 || col >= ROOM_TILES || row >= ROOM_TILES || typeof tile !== 'number' || isRoof[cell] === 1) return null;
    return isStanding[cell] === 1 ? tile - STANDING_HEIGHT : tile;
  };
  const nearest = (cell: number): number => {
    const col = cell % ROOM_TILES, row = Math.floor(cell / ROOM_TILES);
    for (let ring = 0; ring <= FLOOR_LOOK; ring += 1) {
      for (let side = -ring; side <= ring; side += 1) {
        const found = floorOf(col + side, row + ring) ?? floorOf(col + side, row - ring) ?? floorOf(col + ring, row + side) ?? floorOf(col - ring, row + side);
        if (found !== null) return found;
      }
    }
    return 0;
  };
  return Float32Array.from(tiles, (_, cell) => nearest(cell));
};

const wallGround = (levels: RoomLevels): ((x: number, y: number) => number) => {
  const beside = levelsBeside(levels);
  const blended = beside.map((_, cell) => {
    const col = cell % ROOM_TILES, row = Math.floor(cell / ROOM_TILES);
    let sum = 0, count = 0;
    for (let y = Math.max(0, row - WALL_BLEND); y <= Math.min(ROOM_TILES - 1, row + WALL_BLEND); y += 1) {
      for (let x = Math.max(0, col - WALL_BLEND); x <= Math.min(ROOM_TILES - 1, col + WALL_BLEND); x += 1) {
        sum += beside[y * ROOM_TILES + x] ?? 0;
        count += 1;
      }
    }
    return sum / count;
  });
  const at = (col: number, row: number): number => blended[Math.min(ROOM_TILES - 1, Math.max(0, row)) * ROOM_TILES + Math.min(ROOM_TILES - 1, Math.max(0, col))] ?? 0;
  return (x, y) => {
    const u = (x + 0.5) / TILE_PX - 0.5, v = (y + 0.5) / TILE_PX - 0.5, col = Math.floor(u), row = Math.floor(v), right = u - col, down = v - row;
    return (at(col, row) * (1 - right) + at(col + 1, row) * right) * (1 - down) + (at(col, row + 1) * (1 - right) + at(col + 1, row + 1) * right) * down;
  };
};

export { wallGround };
