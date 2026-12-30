/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import type { SceneLamp } from '../height-scene/height-scene.type';
import { windowLevel } from '../windows';

const lampLevel = ({ hours, isWindow = false, isDoor = false }: Pick<SceneLamp, 'hours' | 'isWindow' | 'isDoor'>, hour: number): number => {
  if (isWindow && !(isDoor ? lightSwitches.litDoorways : lightSwitches.litWindows)) return 0;
  return hours ? windowLevel(hours, hour) : 1;
};

export { lampLevel };
