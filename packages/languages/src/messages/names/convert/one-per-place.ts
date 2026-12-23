/* @layer shared-game @kind logic */
import { MATCH_RANK, SURE_RANK } from './convert.constants';
import type { NameMatch } from './convert.type';

const rankOf = ({ reason }: NameMatch): number => (reason === undefined ? SURE_RANK : MATCH_RANK[reason]);

const onePerPlace = (matches: NameMatch[]): NameMatch[] => {
  const best = new Map<string, NameMatch>();
  for (const match of matches) {
    const kept = best.get(match.id);
    if (!kept || rankOf(match) < rankOf(kept)) best.set(match.id, match);
  }
  return [...best.values()];
};

export { onePerPlace };
