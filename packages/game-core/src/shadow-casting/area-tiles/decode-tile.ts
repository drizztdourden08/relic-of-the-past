/* @layer bridge-wasm @kind logic */
import { MIRROR_X, MIRROR_Y, TILE_NUMBER_MASK, TILE_PIXELS, TILE_PX, TILE_WORDS, VRAM_MASK } from './area-tiles.constants';

const decodeTile = (vram: Uint16Array, tileBase: number, word: number): Uint8Array => {
  const pixels = new Uint8Array(TILE_PIXELS);
  const address = tileBase + (word & TILE_NUMBER_MASK) * TILE_WORDS;
  for (let y = 0; y < TILE_PX; y += 1) {
    const row = word & MIRROR_Y ? TILE_PX - 1 - y : y;
    const low = vram[(address + row) & VRAM_MASK] ?? 0;
    const high = vram[(address + row + TILE_PX) & VRAM_MASK] ?? 0;
    for (let x = 0; x < TILE_PX; x += 1) {
      const bit = word & MIRROR_X ? x : TILE_PX - 1 - x;
      const lowBits = ((low >> bit) & 1) | (((low >> (bit + TILE_PX)) & 1) << 1);
      const highBits = (((high >> bit) & 1) << 2) | (((high >> (bit + TILE_PX)) & 1) << 3);
      pixels[y * TILE_PX + x] = lowBits | highBits;
    }
  }
  return pixels;
};

export { decodeTile };
