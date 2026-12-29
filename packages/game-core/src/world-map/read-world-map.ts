/* @layer bridge-wasm @kind logic */
import { findDatAsset } from '@rotp/asset-extraction';
import { buildWorldMap } from './build-world-map';
import { ASSET_NAMES } from './world-map.constants';
import type { WorldMapPicture, WorldMapSide, WorldMapSource } from './world-map.type';

const sourceOf = (file: Uint8Array): WorldMapSource | null => {
  const [graphics, light, dark, palette] = [ASSET_NAMES.graphics, ASSET_NAMES.light, ASSET_NAMES.dark, ASSET_NAMES.palette]
    .map((name) => findDatAsset(file, name));
  return graphics && light && dark && palette ? { graphics, light, dark, palette } : null;
};

/** Null when the asset file holds no world map: the page then leaves the map to the game. */
const readWorldMap = (file: Uint8Array, side: WorldMapSide): WorldMapPicture | null => {
  const source = sourceOf(file);
  return source && buildWorldMap(source, side);
};

export { readWorldMap };
