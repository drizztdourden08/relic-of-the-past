/* @layer bridge-wasm @kind logic */
import { INK, KIND, ROW_COLORS, WATER_ROW } from './ground-kinds.constants';
import type { PaletteFacts, TileLook, TileSort } from './ground-kinds.type';
import { pebbleKinds } from './pebble-kinds';

const soilKind = (ink: number, sort: TileSort): number | null => {
  if (sort === 'soil' && (ink === INK.soil || ink === INK.soilDark)) return KIND.dirt;
  return ink === INK.soil ? KIND.ledge : null;
};

const inkKind = (ink: number, sort: TileSort, { isGrass, isShade }: PaletteFacts): number => {
  if (isGrass[ink]) return KIND.grass;
  if (ink === INK.edge) return KIND.edge;
  if (ink === 0 || Math.floor(ink / ROW_COLORS) === WATER_ROW) return KIND.none;
  if (isShade[ink]) return KIND.shade;
  return soilKind(ink, sort) ?? (sort === 'bush' ? KIND.bush : KIND.solid);
};

const tallKind = (ink: number): number => (ink === INK.bladeGap ? KIND.grass : KIND.tall);

const tileLook = (entries: Uint8Array, facts: PaletteFacts): Omit<TileLook, 'hash'> => {
  const all = entries.length, count = (...inks: number[]): number => entries.reduce((sum, ink) => sum + (inks.includes(ink) ? 1 : 0), 0);
  const grass = entries.reduce((sum, ink) => sum + (facts.isGrass[ink] ?? 0), 0);
  const hasBlades = count(INK.bladeLight) > 0, soil = count(INK.soil, INK.soilDark), edge = count(INK.edge);
  const isTall = hasBlades && count(INK.blade, INK.bladeGap, INK.bladeLight) === all, isSoil = soil > 0 && soil + edge + grass === all;
  const isBush = count(INK.line) > 0 && count(INK.blade) > 0 && count(INK.line, INK.blade, INK.bladeGap) === all;
  const other: TileSort = isBush ? 'bush' : 'plain', sort: TileSort = isSoil ? 'soil' : other;
  return {
    entries, isSoil, isMeadow: grass === all, asPebble: pebbleKinds(entries, count),
    isOpen: grass === all || hasBlades || (edge > 0 && count(INK.soil) > 0),
    kinds: entries.map((ink) => (isTall ? tallKind(ink) : inkKind(ink, sort, facts))),
  };
};

export { tileLook };
