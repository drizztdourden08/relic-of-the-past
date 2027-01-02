/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { tilesOfCore } from '../../shadow-casting/core-frame/tiles-of-core';
import { placeSources } from './place-sources';

const placeTiles = (area: number): AreaTiles | null => {
  const core = placeSources.live(area);
  return (core && tilesOfCore(core, area)) ?? placeSources.kept(area);
};

export { placeTiles };
