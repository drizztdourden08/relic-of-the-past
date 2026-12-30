/* @layer shared-game @kind logic */
import { TRAP_ITEMS } from '@rotp/game-data';
import { createRng } from '../../rng';
import { drawShare } from '../setting-pattern';
import { WHOLE } from './sow-traps.constants';
import type { ItemKey } from '../item-ids';
import type { SeedTraps, TrapKind } from './traps.type';

const sowTraps = (pool: ItemKey[], traps: SeedTraps | undefined, isSpare: (item: ItemKey) => boolean): void => {
  if (traps === undefined) return;
  const rng = createRng(`${traps.draw}:traps:pool`);
  const spare = pool.flatMap((item, at) => (isSpare(item) ? [at] : []));
  const wanted = Math.round(spare.length * traps.share / WHOLE);
  for (let n = 0; n < wanted; n += 1) {
    const [at] = spare.splice(rng.int(spare.length), 1);
    const kind = drawShare(rng, traps.kinds) as TrapKind | undefined;
    if (at !== undefined && kind !== undefined) pool[at] = TRAP_ITEMS[kind];
  }
};

export { sowTraps };
