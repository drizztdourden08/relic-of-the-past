/* @layer bridge-wasm @kind logic */
import type { LandBeside } from '../../land-builder';
import { copyTiles } from '../../land-builder/copy-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { openBeside } from './open-beside';
import { placeTiles } from './place-tiles';

const besideTiles = (core: CoreLightFrame, area: number): readonly LandBeside[] => openBeside(area).flatMap((next): LandBeside[] => {
  const tiles = next === core.area ? core.tiles() : placeTiles(next) ?? core.nextTiles(next);
  return tiles ? [{ area: next, tiles: copyTiles(tiles) }] : [];
});

export { besideTiles };
