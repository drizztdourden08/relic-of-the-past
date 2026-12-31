/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { isFlying } from './is-flying';
import { placeTiles } from './place-tiles';

const areaTilesNow = (core: CoreLightFrame, area: number, isKnown: boolean): AreaTiles | null => {
  if (isFlying()) return placeTiles(area);
  if (area === core.area) return core.tiles();
  return placeTiles(area) ?? (isKnown || core.submodule !== 0 ? null : core.nextTiles(area));
};

export { areaTilesNow };
