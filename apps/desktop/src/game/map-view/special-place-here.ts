/* @layer renderer-lib @kind logic */
import { specialPlaceOf } from '@rotp/game-data';
import type { MapState, SpecialPlace } from '@rotp/game-data';

const specialPlaceHere = ({ isIndoors, overworldScreenIndex, linkX }: MapState): SpecialPlace | null => (
  isIndoors ? null : specialPlaceOf(overworldScreenIndex, linkX)
);

export { specialPlaceHere };
