/* @layer bridge-wasm @kind logic */
import { ATTRIBUTE_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { OUTDOOR_DRY, OUTDOOR_FALLS, TILE_COUNT, TILE_NATURE, WARP_ATTRIBUTE } from './water-ground.constants';

const natureOf = (tile: number, attributes: Uint8Array): number => {
  if (OUTDOOR_FALLS.has(tile)) return TILE_NATURE.fall;
  return OUTDOOR_DRY.has(tile) || attributes[tile & ATTRIBUTE_MASK] === WARP_ATTRIBUTE ? TILE_NATURE.dry : TILE_NATURE.wet;
};

const outdoorNatures = (attributes: Uint8Array): Uint8Array => Uint8Array.from({ length: TILE_COUNT }, (_, tile) => natureOf(tile, attributes));

export { outdoorNatures };
