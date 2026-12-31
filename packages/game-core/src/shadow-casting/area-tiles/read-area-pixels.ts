/* @layer bridge-wasm @kind logic */
import { ATTRIBUTE_MASK, PALETTE_ROW_MASK, PALETTE_SHIFT, TILE_PX } from './area-tiles.constants';
import type { AreaPixels, AreaTiles } from './area-tiles.type';
import { inkEntries } from './ink-entries';
import { layCorrected } from './lay-corrected';
import { layGroundBeside } from './lay-ground-beside';
import { tileReader } from './tile-reader';

const readAreaPixels = (area: AreaTiles): AreaPixels => {
  const { cols, rows, stride, words, attributes } = area;
  const width = cols * TILE_PX;
  const out: AreaPixels = {
    cols, rows, width, height: rows * TILE_PX,
    entries: new Uint8Array(width * rows * TILE_PX),
    isInk: inkEntries(area.cgram),
    palette: area.cgram.slice(),
    hashes: new Uint32Array(cols * rows),
    attributes: new Uint8Array(cols * rows),
    laid: new Uint8Array(width * rows * TILE_PX),
    behind: null,
  };
  const tileOf = tileReader(area);
  for (let cell = 0; cell < cols * rows; cell += 1) {
    const col = cell % cols, row = Math.floor(cell / cols);
    const word = words[row * stride + col] ?? 0;
    const { pixels, hash } = tileOf(word);
    const palette = ((word >> PALETTE_SHIFT) & PALETTE_ROW_MASK) << 4;
    out.hashes[cell] = hash;
    out.attributes[cell] = attributes[word & ATTRIBUTE_MASK] ?? 0;
    for (const [at, pixel] of pixels.entries()) {
      const x = col * TILE_PX + (at % TILE_PX), y = row * TILE_PX + Math.floor(at / TILE_PX);
      out.entries[y * width + x] = pixel ? palette | pixel : 0;
    }
  }
  layCorrected(area, out);
  layGroundBeside(area, out);
  return out;
};

export { readAreaPixels };
