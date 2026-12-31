/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { blurHeights } from '../height-scene';
import type { GroundBase } from '../height-scene';
import { ROOM_SIDE, ROOM_TILES, STANDING_HEIGHT, STANDING_SOFT_PX } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';

const withStanding = (base: GroundBase, { tiles, isStanding }: RoomLevels): GroundBase => {
  const heights = base.heights.slice(), plan = base.plan.slice(), normalX = base.normalX.slice(), normalY = base.normalY.slice();
  const stands = (col: number, row: number): boolean => col >= 0 && row >= 0 && col < ROOM_TILES && row < ROOM_TILES && isStanding[row * ROOM_TILES + col] === 1;
  const isBody = (x: number, y: number): boolean =>
    [[-1, 0], [1, 0], [0, -1], [0, 1]].every(([across = 0, down = 0]) => stands(Math.floor((x + across) / TILE_PX), Math.floor((y + down) / TILE_PX)));
  const raise = (cell: number): void => {
    const left = (cell % ROOM_TILES) * TILE_PX, top = Math.floor(cell / ROOM_TILES) * TILE_PX;
    for (let y = top; y < top + TILE_PX; y += 1) {
      for (let x = left; x < left + TILE_PX; x += 1) {
        if (!isBody(x, y)) continue;
        const at = y * ROOM_SIDE + x;
        heights[at] = Number(tiles[cell]) || STANDING_HEIGHT;
        plan[at] = heights[at] ?? 0;
        normalX[at] = 0;
        normalY[at] = 0;
      }
    }
  };
  for (const [cell, standing] of isStanding.entries()) if (standing === 1) raise(cell);
  return { ...base, tiles, heights, plan: blurHeights(plan, ROOM_SIDE, ROOM_SIDE, STANDING_SOFT_PX), normalX, normalY };
};

export { withStanding };
