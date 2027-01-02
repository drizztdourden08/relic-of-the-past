/* @layer bridge-wasm @kind logic */
import { shownLands } from '../../fluid/shown-lands';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { DARK_WORLD_BIT } from '../weather-now/weather-now.constants';
import { EVERYWHERE, WOODS_PX } from './weather-renderer.constants';

const mistyLand = (area: number): readonly number[] => {
  if (shownLands().length === 0) return EVERYWHERE;
  const [left, top] = areaHome(area & DARK_WORLD_BIT);
  return [left, top, left + WOODS_PX, top + WOODS_PX];
};

export { mistyLand };
