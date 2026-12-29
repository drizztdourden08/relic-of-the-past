/* @layer shared-game @kind logic */
import { entryOf } from '../../../checked-access';
import type { Rng } from '../../../rng';
import { drawShare } from '../../setting-pattern';
import type { SettingShares } from '../../setting-pattern';
import type { ResultList, WinSetting } from '../minigame.type';
import { PRIZE_RESULT, RESULT } from './result-codes.constants';
import { TAIL_RESULTS } from './win-list.constants';
import { winPlaces } from './win-places';

const resultListOf = (rng: Rng, win: WinSetting, contents: SettingShares): ResultList => {
  const places = winPlaces(rng, win);
  const itemAtPlace = new Map(places.map((place, number) => [place, RESULT.item + number]));
  const length = (places[places.length - 1] ?? 0) + TAIL_RESULTS;
  const results = Array.from({ length }, (_unused, at) => {
    const prize = entryOf(PRIZE_RESULT, drawShare(rng, contents) ?? 'nothing');
    return itemAtPlace.get(at + 1) ?? prize;
  });
  return { results, tail: TAIL_RESULTS };
};

export { resultListOf };
