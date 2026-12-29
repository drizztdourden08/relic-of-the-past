/* @layer package @kind logic */
import type { FoundRange, HideRules } from '../rules/hide-rules.type';
import { TILE_PX } from './found.constants';
import type { Spot } from './place.type';
import { samePlace } from './same-place';

const REACH_PX: Readonly<Record<FoundRange, (tiles: number) => number>> = {
  screen: () => Infinity,
  near: (tiles) => tiles * TILE_PX,
  touch: () => TILE_PX,
};

const isInReach = ({ found }: Pick<HideRules, 'found'>, hider: Spot, seeker: Spot): boolean => {
  const { place } = hider;
  if (!place.firm || !seeker.place.firm || place.floor !== seeker.place.floor || !samePlace(place, seeker.place)) return false;
  return Math.max(Math.abs(hider.x - seeker.x), Math.abs(hider.y - seeker.y)) <= REACH_PX[found.range](found.tiles);
};

export { isInReach };
