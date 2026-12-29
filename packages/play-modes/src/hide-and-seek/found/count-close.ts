/* @layer package @kind logic */
import type { Spot } from './place.type';
import { samePlace } from './same-place';

const countClose = (hider: Spot, seekers: readonly Spot[]): number => (
  seekers.filter(({ place }) => place.firm && samePlace(place, hider.place)).length
);

export { countClose };
