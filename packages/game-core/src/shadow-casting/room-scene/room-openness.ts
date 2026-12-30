/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { FULL_CHANNEL, OPEN_REACH, ROOM_SIDE, ROOM_TILES } from './room-scene.constants';

const spread = (cells: Float32Array, step: number): Float32Array => cells.map((_, cell) => {
  const place = step === 1 ? cell % ROOM_TILES : Math.floor(cell / ROOM_TILES);
  let sum = 0, weights = 0;
  for (let away = -OPEN_REACH; away <= OPEN_REACH; away += 1) {
    const weight = OPEN_REACH + 1 - Math.abs(away);
    weights += weight;
    if (place + away >= 0 && place + away < ROOM_TILES) sum += (cells[cell + away * step] ?? 0) * weight;
  }
  return sum / weights;
});

const roomOpenness = (isWall: Uint8Array): Uint8Array => {
  const open = spread(spread(Float32Array.from(isWall, (wall) => 1 - wall), 1), ROOM_TILES);
  const at = (col: number, row: number): number =>
    open[Math.min(ROOM_TILES - 1, Math.max(0, row)) * ROOM_TILES + Math.min(ROOM_TILES - 1, Math.max(0, col))] ?? 0;
  return Uint8Array.from({ length: ROOM_SIDE * ROOM_SIDE }, (_, pixel) => {
    const u = ((pixel % ROOM_SIDE) + 0.5) / TILE_PX - 0.5, v = (Math.floor(pixel / ROOM_SIDE) + 0.5) / TILE_PX - 0.5;
    const col = Math.floor(u), row = Math.floor(v), right = u - col, down = v - row;
    const above = at(col, row) * (1 - right) + at(col + 1, row) * right, below = at(col, row + 1) * (1 - right) + at(col + 1, row + 1) * right;
    return Math.round((above * (1 - down) + below * down) * FULL_CHANNEL);
  });
};

export { roomOpenness };
