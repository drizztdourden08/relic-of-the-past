/* @layer shared-game @kind logic */
import type { Rng } from '../../../rng';
import type { WinSetting } from '../minigame.type';

const WHOLE = 100;

/** Each result wins with the chance. The items left win for sure once only as many places are left as items. */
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
