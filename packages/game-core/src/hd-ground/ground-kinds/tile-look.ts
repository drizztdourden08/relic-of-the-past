/* @layer bridge-wasm @kind logic */
import { DRY_INK, GROWTH_INKS, SURFACE, surfaceKind, surfaceMarks, surfaceOf } from '../ground-surfaces';
import { EDGES, EDGES_DRY, INK, KIND, RIMS, RIMS_DRY, ROW_COLORS, SOILS, SOILS_DRY, WATER_ROW } from './ground-kinds.constants';
import type { LookRules, PaletteFacts, TileLook, TilePictures, TileSort } from './ground-kinds.type';
import { pebbleKinds } from './pebble-kinds';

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

const picturesOf = (entries: Uint8Array, hasDry: boolean, grass: number): TilePictures => {
  const all = entries.length, count = (...inks: number[]): number => entries.reduce((sum, ink) => sum + (inks.includes(ink) ? 1 : 0), 0);
  const hasBlades = count(INK.bladeLight) > 0, soil = count(...(hasDry ? SOILS_DRY : SOILS)), edge = count(...(hasDry ? EDGES_DRY : EDGES));
  return {
    count, hasBlades, isTall: hasBlades && count(INK.blade, INK.bladeGap, INK.bladeLight) === all, isSoil: soil > 0 && soil + edge + grass === all,
    isBush: count(INK.line) > 0 && count(INK.blade) > 0 && count(INK.line, INK.blade, INK.bladeGap) === all, isRim: edge > 0 && count(...(hasDry ? RIMS_DRY : RIMS)) > 0,
  };
};

const sortOf = ({ isSoil, isBush }: TilePictures): TileSort => {
  if (isSoil) return 'soil';
  return isBush ? 'bush' : 'plain';
};

const tallKind = (ink: number): number => (ink === INK.bladeGap ? KIND.grass : KIND.tall);

const tileLook = (entries: Uint8Array, { facts, palette, pairs, parts }: LookRules): Omit<TileLook, 'hash'> => {
  const grass = entries.reduce((sum, ink) => sum + (facts.isGrass[ink] ?? 0), 0), isMeadow = grass === entries.length;
  const pictures = picturesOf(entries, facts.hasDry, grass), sort = sortOf(pictures), { count, hasBlades, isTall, isSoil, isRim } = pictures;
  const surface = surfaceOf(entries, palette, parts), isWild = surface === SURFACE.forestFloor || GROWTH_INKS.has(surface);
  return {
    surface, marks: surfaceMarks(entries, surface, pairs), entries, isSoil, isMeadow, asPebble: pebbleKinds(entries, count),
    isOpen: isWild || isMeadow || hasBlades || isRim,
    kinds: entries.map((ink) => surfaceKind(surface, ink, isTall ? tallKind(ink) : inkKind(ink, sort, facts))),
  };
};

export { tileLook };
