/* @layer bridge-wasm @kind logic */
import { edgedPicture } from './edged-picture';
import { SIGN_SIZE, TILE, TILES_PER_LINE } from './world-map-signs.constants';
import type { SignPicture, TileReader } from './world-map-signs.type';

const tilesPicture = (read: TileReader, first: number, tiles: number, colourOf: (index: number) => number): SignPicture => {
  const size = tiles * TILE;
  const inner = new Uint32Array(size * size);
  for (let y = 0; y < tiles; y++) {
    for (let x = 0; x < tiles; x++) {
      read(first + y * TILES_PER_LINE + x).forEach((index, at) => {
        inner[(y * TILE + Math.floor(at / TILE)) * size + x * TILE + (at % TILE)] = index === 0 ? 0 : colourOf(index);
      });
    }
  }
  return edgedPicture(inner, size, SIGN_SIZE);
};

export { tilesPicture };
