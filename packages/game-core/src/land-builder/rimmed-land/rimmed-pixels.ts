/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import { RIM_TILES } from './rimmed-land.constants';
import type { LandPart, RimLook } from './rimmed-land.type';

const rimmedPixels = ({ pixels: own }: LandPart, look: RimLook): AreaPixels => {
  const cols = own.cols + 2 * RIM_TILES, rows = own.rows + 2 * RIM_TILES, width = cols * TILE_PX, cells = width * rows * TILE_PX;
  const out: AreaPixels = {
    cols, rows, width, height: rows * TILE_PX, entries: new Uint8Array(cells), isInk: own.isInk, palette: own.palette, hashes: new Uint32Array(cols * rows), attributes: new Uint8Array(cols * rows),
    laid: new Uint8Array(cells), behind: null,
  };
  for (let cell = 0; cell < cols * rows; cell += 1) {
    const { part: { pixels }, col, row, isReal } = look(cell % cols, Math.floor(cell / cols)), from = row * pixels.cols + col;
    out.hashes[cell] = isReal ? pixels.hashes[from] ?? 0 : 0;
    out.attributes[cell] = pixels.attributes[from] ?? 0;
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX, source = row * TILE_PX * pixels.width + col * TILE_PX;
    for (let line = 0; line < TILE_PX; line += 1) {
      const at = source + line * pixels.width;
      out.entries.set(pixels.entries.subarray(at, at + TILE_PX), start + line * width);
      out.laid.set(pixels.laid.subarray(at, at + TILE_PX), start + line * width);
    }
  }
  return out;
};

export { rimmedPixels };
