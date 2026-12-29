/* @layer package @kind logic */
import type { HideRules } from '../rules/hide-rules.type';
import type { Spot } from './place.type';
import { REACH_PX } from './reach.constants';
import { samePlace } from './same-place';

const isInReach = ({ found }: Pick<HideRules, 'found'>, hider: Spot, seeker: Spot): boolean => {
  const { place } = hider;
  if (!place.firm || !seeker.place.firm || place.floor !== seeker.place.floor || !samePlace(place, seeker.place)) return false;
  return Math.max(Math.abs(hider.x - seeker.x), Math.abs(hider.y - seeker.y)) <= REACH_PX[found.range](found.tiles);
};

export { isInReach };
