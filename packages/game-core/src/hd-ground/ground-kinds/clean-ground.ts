/* @layer bridge-wasm @kind logic */
import { groundBeside, inkEntries } from '../../shadow-casting/area-tiles';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import { ATTRIBUTE_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { SURFACE_BYTES } from '../ground-surfaces';
import { CLEAN_CELLS_PER_STEP } from './ground-kinds.constants';
import type { KindsDraft, KindsStep } from './ground-kinds.type';

const pixelsOf = ({ cols, rows, width, height, clean, looks, tiles: { stride, words, cgram, attributes } }: KindsDraft): AreaPixels => ({
  cols, rows, width, height, entries: clean, isInk: inkEntries(cgram), palette: cgram, hashes: Uint32Array.from(looks, ({ hash }) => hash),
  attributes: Uint8Array.from(looks, (_, cell) => attributes[(words[Math.floor(cell / cols) * stride + (cell % cols)] ?? 0) & ATTRIBUTE_MASK] ?? 0),
  laid: new Uint8Array(clean.length),
  behind: null,
});

const cleanGround = (draft: KindsDraft): KindsStep => {
  const { kinds, clean, entries, tiles, surface: { bytes } } = draft;
  clean.set(entries);
  const { cells, sourceOf, lay } = groundBeside(tiles, pixelsOf(draft));
  let done = 0;
  return () => {
    for (const cell of cells.slice(done, done + CLEAN_CELLS_PER_STEP)) {
      const from = sourceOf(cell);
      if (from === null) continue;
      const { pixels, toSource } = lay({ cell, from });
      for (const pixel of pixels) {
        const source = pixel + toSource;
        kinds[pixel] = kinds[source] ?? 0;
        bytes.copyWithin(pixel * SURFACE_BYTES, source * SURFACE_BYTES, (source + 1) * SURFACE_BYTES);
      }
    }
    done += CLEAN_CELLS_PER_STEP;
    return done >= cells.length;
  };
};

export { cleanGround };
