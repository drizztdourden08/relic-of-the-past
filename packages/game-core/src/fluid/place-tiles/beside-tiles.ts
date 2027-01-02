/* @layer bridge-wasm @kind logic */
import type { LandBeside } from '../../land-builder';
import { copyTiles } from '../../land-builder/copy-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { areaTilesNow } from './area-tiles-now';
import { openBeside } from './open-beside';

const besideTiles = (core: CoreLightFrame, area: number): readonly LandBeside[] => openBeside(area).flatMap((next): LandBeside[] => {
  const tiles = areaTilesNow(core, next, false);
  return tiles ? [{ area: next, tiles: copyTiles(tiles) }] : [];
});

export { besideTiles };
