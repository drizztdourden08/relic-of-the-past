/* @layer renderer-lib @kind logic */
import { SAME_SPOT } from './map-view.constants';
import type { CellPoint } from './map-view.type';

const onePerSpot = <T extends CellPoint>(spots: readonly T[], rankOf: (spot: T) => number): T[] => spots.reduce<T[]>((kept, spot) => {
  const at = kept.findIndex(({ x, y }) => Math.abs(x - spot.x) <= SAME_SPOT && Math.abs(y - spot.y) <= SAME_SPOT);
  const there = kept[at];
  if (!there) return [...kept, spot];
  return rankOf(spot) > rankOf(there) ? kept.map((old, index) => (index === at ? spot : old)) : kept;
}, []);

export { onePerSpot };
