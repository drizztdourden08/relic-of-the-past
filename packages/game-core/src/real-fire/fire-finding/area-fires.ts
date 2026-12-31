/* @layer bridge-wasm @kind logic */
import { CAMP } from '../real-fire.constants';
import type { FireSpot } from '../real-fire.type';
import { CAMP_AREA, CAMP_PLACE, FLAME_HOT, FLAME_WARM } from './standing-fires.constants';

const areaFires = (area: number): FireSpot[] => {
  if (area !== CAMP_AREA) return [];
  const [x, y] = CAMP_PLACE, id = `${String(x)},${String(y)}`;
  return [{ id, beat: id, x, y, way: 'up', shape: CAMP, boxes: [[x - 14, y - 42, x + 14, y + 1]], bed: null, foot: y + 4, hot: FLAME_HOT, warm: FLAME_WARM }];
};

export { areaFires };
