/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { GROWTH_INKS, LAND, layLand, markWaterline, numberStones, ROLE, SURFACE_BYTES, UNKNOWN_LAND } from '../ground-surfaces';
import type { SurfaceDraft, SurfaceStep } from '../ground-surfaces';
import { codeStones, freeSoil } from '../ground-walls';
import type { WallDraft } from '../ground-walls';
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

const knownRoles = ({ around, width }: KindsDraft) => (at: number): number => {
  if (!around) return ROLE.rock;
  const { ground, box } = around, row = box.top * TILE_PX + Math.floor(at / width), col = box.left * TILE_PX + (at % width);
  return ground.surface.bytes[(row * ground.width + col) * SURFACE_BYTES] ?? ROLE.none;
};

const laySurfaces = (draft: KindsDraft): KindsStep => {
  const { width, clean, palette, surface, around } = draft;
  const own: SurfaceDraft = { width, entries: clean, palette, bytes: surface.bytes, from: around ? [around.box.left * TILE_PX, around.box.top * TILE_PX] : [0, 0] };
  const walls: WallDraft = { ...own, knownRole: knownRoles(draft) };
  const makers = [...(surface.parts.hasWalls ? [() => freeSoil(walls), () => codeStones(walls)] : []), () => markWaterline(own), () => numberStones(own), () => layLand(own, landReader(draft))];
  let step: SurfaceStep | null = null;
  return () => {
    step ??= makers.shift()?.() ?? null;
    if (step?.()) step = null;
    return step === null && makers.length === 0;
  };
};

export { laySurfaces };
