/* @layer shared-asset-extraction @kind logic */
import { decodeGbaPacked4bppTile, encodeSnesPlanar4bppTile } from '../../../graphics/gba-native';
import { TILE_BYTES, TILE_SIDE } from './item-picture-source.constants';

const itemCell = (tiles: Uint8Array, word: number): Buffer => {
  const pixels = decodeGbaPacked4bppTile(tiles, (word & 0x3ff) * TILE_BYTES);
  const acrossFlip = word & 0x400 ? TILE_SIDE - 1 : 0;
  const downFlip = word & 0x800 ? TILE_SIDE - 1 : 0;
  return encodeSnesPlanar4bppTile(pixels.map((_, at) => {
    const x = (at % TILE_SIDE) ^ acrossFlip;
    const y = Math.floor(at / TILE_SIDE) ^ downFlip;
    return pixels[y * TILE_SIDE + x] ?? 0;
  }));
};

export { itemCell };
