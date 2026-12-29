/* @layer shared-game @kind logic */
import type { Rng } from '../../../rng';
import type { WinSetting } from '../minigame.type';
import { chancePlaces } from './chance-places';
import { surePlaces } from './sure-places';
import { LAST_PLACE } from './win-list.constants';

/** The places of the items in the list, counted from 1, in rising order. */
const winPlaces = (rng: Rng, win: WinSetting): readonly number[] => {
  if (win.items === 0) return [];
  if (win.way === 'sure') return surePlaces(rng, win);
  return chancePlaces(rng, win, win.way === 'limit' ? win.latest : LAST_PLACE);
};

export { winPlaces };
