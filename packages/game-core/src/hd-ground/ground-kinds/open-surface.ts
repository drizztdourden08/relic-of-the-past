/* @layer bridge-wasm @kind logic */
import { GROWTH_INKS, SURFACE, SURFACE_BYTES } from '../ground-surfaces';
import type { SurfaceMap } from '../ground-surfaces';
import type { SurfaceWanted } from './ground-kinds.type';

const openSurface = ({ pixels, looks, facts, pairs, parts, known }: SurfaceWanted): SurfaceMap => {
  const grown = looks.find(({ surface }) => GROWTH_INKS.has(surface));
  return {
    bytes: new Uint8Array(pixels * SURFACE_BYTES), pairs, parts, hasDry: facts.hasDry, floors: null,
    hasSand: known?.hasSand ?? looks.some(({ surface }) => surface === SURFACE.sand),
    growth: known ? known.growth : GROWTH_INKS.get(grown?.surface ?? 0) ?? null,
  };
};

export { openSurface };
