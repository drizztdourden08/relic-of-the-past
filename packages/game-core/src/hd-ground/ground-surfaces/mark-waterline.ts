/* @layer bridge-wasm @kind logic */
import { BANK_INKS, PIXELS_PER_MARK_STEP, ROLE, SURFACE_BYTES, WATERLINE_INK } from './ground-surfaces.constants';
import type { SurfaceDraft, SurfaceStep } from './ground-surfaces.type';

const markWaterline = ({ width, entries, bytes }: SurfaceDraft): SurfaceStep => {
  let at = width;
  return () => {
    for (const end = Math.min(entries.length, at + PIXELS_PER_MARK_STEP); at < end; at += 1) {
      if (entries[at] !== WATERLINE_INK) continue;
      const above = entries[at - width] ?? 0;
      if (above >= BANK_INKS.first && above <= BANK_INKS.last) bytes[at * SURFACE_BYTES] = ROLE.waterline;
    }
    return at >= entries.length;
  };
};

export { markWaterline };
