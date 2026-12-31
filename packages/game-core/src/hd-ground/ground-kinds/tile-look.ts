/* @layer bridge-wasm @kind logic */
import { GROWTH_INKS, SURFACE, surfaceKind, surfaceMarks, surfaceOf } from '../ground-surfaces';
import { cliffMarks } from '../ground-walls';
import { EDGES, EDGES_DRY, INK, RIMS, RIMS_DRY } from './ground-kinds.constants';
import type { InkCount, LookRules, TileLook, TileSort } from './ground-kinds.type';
import { kindsOfLook } from './kinds-of-look';
import { pebbleKinds } from './pebble-kinds';
import { tileSort } from './tile-sort';

const isRim = (count: InkCount, hasDry: boolean): boolean => count(...(hasDry ? EDGES_DRY : EDGES)) > 0 && count(...(hasDry ? RIMS_DRY : RIMS)) > 0;

const isGrown = (count: InkCount, sort: TileSort, surface: number): boolean =>
  sort === 'cut' || surface === SURFACE.forestFloor || GROWTH_INKS.has(surface) || (count(INK.bladeLight) > 0 && count(INK.line) === 0);

const tileLook = (entries: Uint8Array, { facts, palette, pairs, parts }: LookRules): Omit<TileLook, 'hash'> => {
  const count = (...inks: number[]): number => entries.reduce((sum, ink) => sum + (inks.includes(ink) ? 1 : 0), 0);
  const grass = entries.reduce((sum, ink) => sum + (facts.isGrass[ink] ?? 0), 0), isMeadow = grass === entries.length;
  const sort = tileSort(count, { all: entries.length, grass, hasDry: facts.hasDry }), surface = surfaceOf(entries, palette, parts), own = kindsOfLook(entries, sort, facts);
  return {
    surface, marks: surfaceMarks(entries, surface, pairs) ?? (parts.hasWalls ? cliffMarks(entries) : null), entries, clean: entries, isSoil: sort === 'soil', isMeadow, asPebble: pebbleKinds(entries, count),
    isOpen: isMeadow || isGrown(count, sort, surface) || isRim(count, facts.hasDry),
    kinds: entries.map((ink, at) => surfaceKind(surface, ink, own[at] ?? 0)),
  };
};

export { tileLook };
