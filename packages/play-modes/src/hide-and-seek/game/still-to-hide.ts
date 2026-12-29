/* @layer package @kind logic */
import type { HideGame } from './hide-game.type';

const stillToHide = ({ players, results }: Pick<HideGame, 'players' | 'results'>): string[] => {
  const hid = new Set(results.filter(({ since }) => since !== null).map(({ hider }) => hider));
  return players.map(({ id }) => id).filter((id) => !hid.has(id));
};

export { stillToHide };
