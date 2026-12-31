/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../area-tiles';
import { AREA_STRIDE, ATTRIBUTE_BYTES, CGRAM_WORDS, GROUND_TILE_WORDS, HEADER, SCREEN_TILES, VRAM_WORDS } from './core-frame.constants';
import type { TileAddresses } from './core-frame.type';
import { correctedAt } from './corrected-at';

const tilesAt = (heap: Uint8Array, header: Int32Array, { tiles, withoutShadows, corrected, vram, cgram, isBig }: TileAddresses): AreaTiles => {
  const words = (at: number, count: number): Uint16Array => new Uint16Array(heap.buffer, heap.byteOffset + at, count);
  const side = isBig ? SCREEN_TILES * 2 : SCREEN_TILES, attributes = header[HEADER.attributes] ?? 0;
  return {
    cols: side, rows: side, stride: AREA_STRIDE,
    words: words(tiles, AREA_STRIDE * AREA_STRIDE), vram: words(vram, VRAM_WORDS), cgram: words(cgram, CGRAM_WORDS),
    attributes: heap.subarray(attributes, attributes + ATTRIBUTE_BYTES),
    tileBase: header[HEADER.groundTiles] ?? 0,
    get withoutShadows() {
      const at = withoutShadows();
      return at ? words(at, GROUND_TILE_WORDS) : null;
    },
    get corrected() { return correctedAt(heap, corrected()); },
  };
};

export { tilesAt };
