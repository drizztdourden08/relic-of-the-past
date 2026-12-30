/* @layer shared-game @kind logic */
import { MAP_SCREEN_CELLS } from '../../data';
import type { SpecialPlace } from './map-view.type';
import { CELL_PX, SPECIAL_PLACES } from './special-places.constants';

const specialPlaceOf = (screen: number, worldX: number): SpecialPlace | null => {
  const cell = Math.floor(worldX / CELL_PX) % MAP_SCREEN_CELLS;
  return SPECIAL_PLACES.find(({ screens, from, to }) => screens.includes(screen) && cell >= from && cell < to) ?? null;
};

export { specialPlaceOf };
