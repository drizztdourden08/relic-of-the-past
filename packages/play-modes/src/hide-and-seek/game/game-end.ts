/* @layer package @kind logic */
import { standings } from '../points/standings';
import type { GameEnd, HideGame } from './hide-game.type';
import { stillToHide } from './still-to-hide';

const gameEnd = (game: HideGame): GameEnd | null => {
  const { rounds } = game.rules;
  const played = game.results.filter(({ since }) => since !== null).length;
  if (rounds.kind === 'count') return played >= rounds.count ? 'rounds' : null;
  if (rounds.kind === 'points') return (standings(game)[0]?.points ?? 0) >= rounds.points ? 'points' : null;
  return played > 0 && stillToHide(game).length === 0 ? 'everybody-hid' : null;
};

export { gameEnd };
