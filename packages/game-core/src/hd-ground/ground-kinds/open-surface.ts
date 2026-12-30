/* @layer bridge-wasm @kind logic */
import { GROWTH_INKS, SURFACE, SURFACE_BYTES } from '../ground-surfaces';
import type { GroundParts, Pairs, SurfaceMap } from '../ground-surfaces';
import type { TileLook } from './ground-kinds.type';

interface SurfaceWanted {
  pixels: number;
  looks: readonly TileLook[];
  pairs: Pairs;
  parts: GroundParts;
  hasDry: boolean;
  known: SurfaceMap | undefined;
}

const openSurface = ({ pixels, looks, pairs, parts, hasDry, known }: SurfaceWanted): SurfaceMap => {
  const grown = looks.find(({ surface }) => GROWTH_INKS.has(surface));
  return {
    bytes: new Uint8Array(pixels * SURFACE_BYTES), pairs, parts, hasDry,
    hasSand: known?.hasSand ?? looks.some(({ surface }) => surface === SURFACE.sand),
    growth: known ? known.growth : GROWTH_INKS.get(grown?.surface ?? 0) ?? null,
  };
};

export { openSurface };
