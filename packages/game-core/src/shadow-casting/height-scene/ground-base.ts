/* @layer bridge-wasm @kind logic */
import type { GroundLevel } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { groundHeights } from './ground-heights';
import type { GroundBase } from './height-scene.type';
import { tileLevels } from './tile-levels';
import { withSlopes } from './with-slopes';

const known = new WeakMap<readonly GroundLevel[], GroundBase>();

const groundBase = (area: AreaPixels, levels: readonly GroundLevel[], waterLevel: number): GroundBase => {
  const tiles = tileLevels(area, levels, waterLevel);
  const before = known.get(levels);
  if (before?.tiles.length === tiles.length && before.tiles.every((level, cell) => level === tiles[cell])) return before;
  const base = withSlopes(area, tiles, groundHeights(area, tiles));
  known.set(levels, base);
  return base;
};

export { groundBase };
