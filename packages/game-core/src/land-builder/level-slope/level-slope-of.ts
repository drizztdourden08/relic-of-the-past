/* @layer bridge-wasm @kind logic */
import { joinedLevelsOf } from '@rotp/game-data/light-data';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { AREAS_IN_WORLD, WORLD_TILES } from './level-slope.constants';
import type { LevelSlope } from './level-slope.type';
import { sideLifts } from './side-lifts';
import { worldSlope } from './world-slope';

const levelSlopeOf = (area: number): LevelSlope | null => {
  const levels = joinedLevelsOf(area), [left, top] = areaHome(area);
  if (!levels) return null;
  const { size } = levels, world = worldSlope(Math.floor(area / AREAS_IN_WORLD) * AREAS_IN_WORLD), lifts = new Float32Array(size * size);
  for (let row = 0; row < size; row += 1) {
    const from = (top / TILE_PX + row) * WORLD_TILES + left / TILE_PX;
    lifts.set(world.subarray(from, from + size), row * size);
  }
  return { size, sides: sideLifts(levels.cells, lifts, size), lifts };
};

export { levelSlopeOf };
