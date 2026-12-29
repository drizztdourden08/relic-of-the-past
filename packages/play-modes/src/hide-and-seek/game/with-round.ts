/* @layer package @kind logic */
import type { RoundState } from '../round/round-state.type';
import { gameEnd } from './game-end';
import type { HideGame } from './hide-game.type';

const withRound = (game: HideGame, round: RoundState): HideGame => {
  if (round === game.round) return game;
  if (round.kind !== 'over') return { ...game, round };
  const over = { ...game, round, results: [...game.results, round] };
  return { ...over, end: gameEnd(over) };
};

export { withRound };
