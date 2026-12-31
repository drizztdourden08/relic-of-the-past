/* @layer bridge-wasm @kind logic */
import { INK } from './ground-kinds.constants';
import type { PaletteFacts, TileLook } from './ground-kinds.type';
import { kindsOfLook } from './kinds-of-look';
import { pebbleKinds } from './pebble-kinds';
import { tileSort } from './tile-sort';

const tileLook = (entries: Uint8Array, facts: PaletteFacts): Omit<TileLook, 'hash'> => {
  const all = entries.length, count = (...inks: number[]): number => entries.reduce((sum, ink) => sum + (inks.includes(ink) ? 1 : 0), 0);
  const grass = entries.reduce((sum, ink) => sum + (facts.isGrass[ink] ?? 0), 0), sort = tileSort(count, all, grass);
  return {
    entries, isSoil: sort === 'soil', isMeadow: grass === all, asPebble: pebbleKinds(entries, count),
    isOpen: grass === all || sort === 'cut' || (count(INK.bladeLight) > 0 && count(INK.line) === 0) || (count(INK.edge) > 0 && count(INK.soil) > 0),
    kinds: kindsOfLook(entries, sort, facts),
  };
};

export { tileLook };
