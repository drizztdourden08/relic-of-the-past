/* @layer packages @kind logic */
import { MUSIC_CLAIM } from '../content/mod-content.constants';
import type { Claimant, Clash } from './clashes-of.type';

const sharedBy = (winner: Claimant, loser: Claimant): Clash | null => {
  const theirs = new Set(loser.claims);
  const shared = winner.claims.filter((claim) => theirs.has(claim));
  if (shared.length === 0) return null;
  const count = (mark: string): number => shared.filter((claim) => claim.startsWith(mark)).length;
  return { winner: winner.id, loser: loser.id, sprites: count('sprite:'), rooms: count('room:'), names: count('name:'), colours: count('colour:'), music: shared.includes(MUSIC_CLAIM) };
};

const clashesOf = (ordered: readonly Claimant[]): Clash[] =>
  ordered.flatMap((winner, at) => ordered.slice(0, at).flatMap((loser) => sharedBy(winner, loser) ?? []));

export { clashesOf };
