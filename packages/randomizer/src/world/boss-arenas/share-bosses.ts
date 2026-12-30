/* @layer shared-game @kind logic */
import { itemAt } from '../../checked-access';
import type { Rng } from '../../rng';
import { fitsArena } from './fits-arena';
import type { ArenaId, BossArena, BossId } from './boss-arenas.type';

interface BossShare {
  arenas: readonly BossArena[];
  joins: readonly BossId[];
  once: boolean;
}

const bagOf = (rng: Rng, { arenas, joins, once }: BossShare): BossId[] => {
  if (!once) return [];
  const usual = arenas.map((arena) => arena.usual).filter((boss) => joins.includes(boss));
  const missing = arenas.length - usual.length;
  return rng.shuffle([...usual, ...Array.from({ length: missing }, () => itemAt(joins, rng.int(joins.length)))]);
};

const shareBosses = (rng: Rng, share: BossShare): ReadonlyMap<ArenaId, BossId> => {
  const { arenas, joins } = share;
  const bag = bagOf(rng, share);
  const choosiest = arenas
    .map((arena) => ({ arena, fits: joins.filter((boss) => fitsArena(arena, boss)) }))
    .filter(({ fits }) => fits.length > 0)
    .toSorted((a, b) => a.fits.length - b.fits.length);
  return new Map(choosiest.map(({ arena, fits }) => {
    const at = bag.findIndex((boss) => fits.includes(boss));
    const [drawn = itemAt(fits, rng.int(fits.length))] = at < 0 ? [] : bag.splice(at, 1);
    return [arena.id, drawn];
  }));
};

export { shareBosses };
