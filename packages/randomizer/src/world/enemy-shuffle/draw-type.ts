/* @layer shared-game @kind logic */
import { drawShare, drawTicked } from '../setting-pattern';
import type { Rng } from '../../rng';
import type { EnemyCast } from './enemy-shuffle.type';

const drawType = (rng: Rng, types: readonly number[], { groupOf, often }: EnemyCast): number | undefined => {
  const groups = new Set(types.map((type) => groupOf.get(type)));
  const shares = Object.fromEntries(Object.entries(often).filter(([group]) => [...groups].some((held) => held === group)));
  const group = drawShare(rng, shares);
  const drawn = drawTicked(rng, types.filter((type) => groupOf.get(type) === group).map(String));
  return drawn === undefined ? undefined : Number(drawn);
};

export { drawType };
