/* @layer bridge-wasm @kind logic */
import { DRY_INK, GROWTH_INKS, SURFACE, surfaceKind, surfaceMarks, surfaceOf } from '../ground-surfaces';
import { INK, KIND, ROW_COLORS, WATER_ROW } from './ground-kinds.constants';
import type { LookRules, PaletteFacts, TileLook, TileSort } from './ground-kinds.type';
import { pebbleKinds } from './pebble-kinds';

const SOILS = [INK.soil, INK.soilDark], SOILS_DRY = [...SOILS, DRY_INK.soil, DRY_INK.dark];
const EDGES = [INK.edge], EDGES_DRY = [...EDGES, DRY_INK.edge];

const soilKind = (ink: number, sort: TileSort): number | null => {
  if (sort === 'soil' && (ink === INK.soil || ink === INK.soilDark || ink === DRY_INK.soil || ink === DRY_INK.dark)) return KIND.dirt;
  return ink === INK.soil ? KIND.ledge : null;
};

const inkKind = (ink: number, sort: TileSort, { hasDry, isGrass, isShade }: PaletteFacts): number => {
  if (isGrass[ink]) return KIND.grass;
  if (ink === INK.edge || (hasDry && ink === DRY_INK.edge)) return KIND.edge;
  if (ink === 0 || Math.floor(ink / ROW_COLORS) === WATER_ROW) return KIND.none;
  if (isShade[ink]) return KIND.shade;
  return soilKind(ink, sort) ?? (sort === 'bush' ? KIND.bush : KIND.solid);
};

const tallKind = (ink: number): number => (ink === INK.bladeGap ? KIND.grass : KIND.tall);

const tileLook = (entries: Uint8Array, { facts, palette, pairs, parts }: LookRules): TileLook => {
  const all = entries.length, count = (...inks: number[]): number => entries.reduce((sum, ink) => sum + (inks.includes(ink) ? 1 : 0), 0);
  const grass = entries.reduce((sum, ink) => sum + (facts.isGrass[ink] ?? 0), 0);
  const hasBlades = count(INK.bladeLight) > 0, soil = count(...(facts.hasDry ? SOILS_DRY : SOILS)), edge = count(...(facts.hasDry ? EDGES_DRY : EDGES));
  const isTall = hasBlades && count(INK.blade, INK.bladeGap, INK.bladeLight) === all, isSoil = soil > 0 && soil + edge + grass === all;
  const isBush = count(INK.line) > 0 && count(INK.blade) > 0 && count(INK.line, INK.blade, INK.bladeGap) === all;
  const other: TileSort = isBush ? 'bush' : 'plain', sort: TileSort = isSoil ? 'soil' : other;
  const surface = surfaceOf(entries, palette, parts), isWild = surface === SURFACE.forestFloor || GROWTH_INKS.has(surface);
  return {
    surface, marks: surfaceMarks(entries, surface, pairs), entries, isSoil, isMeadow: grass === all, asPebble: pebbleKinds(entries, count),
    isOpen: isWild || grass === all || hasBlades || (edge > 0 && soil > 0),
    kinds: entries.map((ink) => surfaceKind(surface, ink, isTall ? tallKind(ink) : inkKind(ink, sort, facts))),
  };
};

export { tileLook };
