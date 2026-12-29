/* @layer bridge-wasm @kind logic */
import { decode3bppTile, decompress, findDatAsset, unpackPackedBytes } from '@rotp/asset-extraction';
import { BIRD_SHEET, MAP_SHEET, SIGN_ASSETS, TILE_BYTES_3BPP } from './world-map-signs.constants';
import type { SignSheets } from './world-map-signs.type';

const readSignSheets = (file: Uint8Array): SignSheets | null => {
  const [packed, palette] = [findDatAsset(file, SIGN_ASSETS.sheets), findDatAsset(file, SIGN_ASSETS.palette)];
  const sheets = packed ? unpackPackedBytes(packed) : [];
  const [map, birdPacked] = [sheets[MAP_SHEET.index], sheets[BIRD_SHEET]];
  if (!map || !birdPacked || !palette) return null;
  const bird = decompress(0, (at) => birdPacked[at] ?? 0, false);
  return {
    map: (tile) => decode3bppTile(map, (MAP_SHEET.firstTile + tile) * TILE_BYTES_3BPP),
    bird: (tile) => decode3bppTile(bird, tile * TILE_BYTES_3BPP),
    palette,
  };
};

export { readSignSheets };
