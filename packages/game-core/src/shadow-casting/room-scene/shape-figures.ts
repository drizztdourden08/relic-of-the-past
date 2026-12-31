/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { blurHeights } from '../height-scene';
import type { GroundBase } from '../height-scene';
import { PLATE_HEIGHT } from './figures.constants';
import type { Figure } from './figures.type';
import { ROOM_SIDE, ROOM_TILES, STANDING_HEIGHT, STANDING_SOFT_PX } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';

const shapeFigures = (base: GroundBase, { tiles, isStanding }: RoomLevels, figures: readonly Figure[]): GroundBase => {
  if (figures.length === 0) return base;
  const heights = base.heights.slice();
  for (const { cell, parts, width, tall } of figures) {
    const start = Math.floor(cell / ROOM_TILES) * TILE_PX * ROOM_SIDE + (cell % ROOM_TILES) * TILE_PX, partHeights = [0, PLATE_HEIGHT, tall];
    const raised = isStanding[cell] === 1 ? STANDING_HEIGHT : 0, floor = (Number(tiles[cell]) || raised) - raised;
    for (const [at, part] of parts.entries()) heights[start + Math.floor(at / width) * ROOM_SIDE + (at % width)] = floor + (partHeights[part] ?? 0);
  }
  const change = blurHeights(heights.map((height, at) => height - (base.heights[at] ?? 0)), ROOM_SIDE, ROOM_SIDE, STANDING_SOFT_PX);
  return { ...base, heights, plan: base.plan.map((height, at) => height + (change[at] ?? 0)) };
};

export { shapeFigures };
