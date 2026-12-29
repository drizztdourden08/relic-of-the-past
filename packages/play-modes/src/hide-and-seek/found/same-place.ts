/* @layer package @kind logic */
import type { Place } from './place.type';

const samePlace = (one: Place, other: Place): boolean => (
  one.world === other.world && one.screen === other.screen && one.entrance === other.entrance
);

export { samePlace };
