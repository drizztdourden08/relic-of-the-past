/* @layer bridge-wasm @kind logic */
import { decode4bppTile } from '@rotp/asset-extraction';
import { tilesPicture } from './tiles-picture';
import { HERO_HEAD_TILE, TILE_BYTES_4BPP } from './world-map-signs.constants';
import type { SignPicture } from './world-map-signs.type';

const heroHeadPicture = (pixels: Uint8Array, row: ArrayLike<number>): SignPicture =>
  tilesPicture((tile) => decode4bppTile(pixels, tile * TILE_BYTES_4BPP), HERO_HEAD_TILE, 2, (index) => row[index] ?? 0);

export { heroHeadPicture };
