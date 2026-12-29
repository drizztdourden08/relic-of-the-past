/* @layer package @kind logic */
import type { HideGame, StartRefusal } from './hide-game.type';

const startRefusal = ({ round, players, end }: HideGame): StartRefusal | null => {
  if (end !== null) return 'game-over';
  if (round.kind !== 'waiting') return 'not-waiting';
  const here = players.filter(({ awaySince }) => awaySince === null);
  if (!here.some(({ id }) => id === round.hider)) return 'hider-away';
  return here.length < 2 ? 'too-few' : null;
};

export { startRefusal };
