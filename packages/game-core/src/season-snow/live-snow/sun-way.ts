/* @layer bridge-wasm @kind logic */
import { skyPlace } from '../../shadow-casting/day-cycle/sky-place';
import { DEGREES, LOWEST_SUN } from './live-snow.constants';

const sunWay = (hour: number): readonly [x: number, y: number, rise: number] => {
  const { direction, elevation } = skyPlace(hour);
  return [Math.cos(direction / DEGREES), Math.sin(direction / DEGREES), Math.tan(Math.max(LOWEST_SUN, elevation) / DEGREES)];
};

export { sunWay };
