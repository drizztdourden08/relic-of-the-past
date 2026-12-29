/* @layer shared-game @kind logic */
import type { Rng } from '../../../rng';
import type { WinSetting } from '../minigame.type';
import { WHOLE } from './chance-places.constants';

const chancePlaces = (rng: Rng, { items, percent }: WinSetting, latest: number): readonly number[] => {
  const last = Math.max(latest, items);
  const places: number[] = [];
  for (let place = 1; places.length < items; place += 1) {
    const mustWin = last - place < items - places.length;
    if (rng.next() * WHOLE < percent || mustWin) places.push(place);
  }
  return places;
};

export { chancePlaces };
