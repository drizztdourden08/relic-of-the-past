/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { GROWTH_INKS, LAND, layLand, markWaterline, numberStones, UNKNOWN_LAND } from '../ground-surfaces';
import type { SurfaceDraft, SurfaceStep } from '../ground-surfaces';
import { INK, KIND } from './ground-kinds.constants';
import type { KindsDraft, KindsStep } from './ground-kinds.type';

const inkLands = ({ palette, facts }: KindsDraft): Uint8Array => {
  const greens = new Set([palette[INK.grass], palette[INK.edge]]);
  return Uint8Array.from(facts.isDry, (isDry, ink) => {
    if (isDry) return LAND.dry;
    return greens.has(palette[ink]) ? LAND.green : UNKNOWN_LAND;
  });
};

const landReader = (draft: KindsDraft): ((at: number) => number) => {
  const { kinds, entries, clean, looks, cols, width, surface: { growth } } = draft, lands = inkLands(draft);
  const hasThicket = Uint8Array.from(looks, ({ surface }) => (GROWTH_INKS.has(surface) ? 1 : 0));
  return (at) => {
    const kind = kinds[at];
    if (kind === KIND.none || kind === KIND.solid) return UNKNOWN_LAND;
    const cell = Math.floor(at / width / TILE_PX) * cols + Math.floor((at % width) / TILE_PX);
    const ink = clean[at] ?? 0, isLaidThicket = growth !== null && ink !== entries[at] && (ink === growth.ink || ink === growth.dark);
    return hasThicket[cell] || isLaidThicket ? LAND.thicket : lands[ink] ?? UNKNOWN_LAND;
  };
};

const laySurfaces = (draft: KindsDraft): KindsStep => {
  const { width, clean, palette, surface, around } = draft;
  const own: SurfaceDraft = { width, entries: clean, palette, bytes: surface.bytes, from: around ? [around.box.left * TILE_PX, around.box.top * TILE_PX] : [0, 0] };
  const makers = [() => markWaterline(own), () => numberStones(own), () => layLand(own, landReader(draft))];
  let step: SurfaceStep | null = null;
  return () => {
    step ??= makers.shift()?.() ?? null;
    if (step?.()) step = null;
    return step === null && makers.length === 0;
  };
};

export { laySurfaces };
