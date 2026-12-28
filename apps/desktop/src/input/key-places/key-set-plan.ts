/* @layer renderer-lib @kind logic */
import { ALL_KEY_PLACES } from './all-key-places.constants';
import { closedGaps } from './closed-gaps';
import type { KeyPlace, KeySetPlan } from './key-places.type';

const keySetPlan = (codes: readonly string[]): KeySetPlan => {
  const places = codes.map((code) => ALL_KEY_PLACES.get(code)).filter((place): place is KeyPlace => place !== undefined);
  const toX = closedGaps(places.map(({ x, w }) => ({ at: x, size: w })));
  const toY = closedGaps(places.map(({ y, h }) => ({ at: y, size: h })));
  const keys = places.map((place) => ({ ...place, x: toX(place.x), y: toY(place.y) }));
  return {
    keys,
    columns: Math.max(0, ...keys.map(({ x, w }) => x + w)),
    rows: Math.max(0, ...keys.map(({ y, h }) => y + h)),
  };
};

export { keySetPlan };
