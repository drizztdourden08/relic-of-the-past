/* @layer bridge-wasm @kind logic */
import type { GroundLevel } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { groundHeights } from './ground-heights';
import { groundMemory } from './ground-memory';
import type { GroundBase } from './height-scene.type';
import { tileLevels } from './tile-levels';
import { withSlopes } from './with-slopes';

const groundBase = (area: AreaPixels, levels: readonly GroundLevel[], waterLevel: number): GroundBase => {
  const tiles = tileLevels(area, levels, waterLevel);
  return groundMemory.find(levels, tiles) ?? groundMemory.keep(levels, withSlopes(area, tiles, groundHeights(area, tiles)));
};

export { groundBase };
