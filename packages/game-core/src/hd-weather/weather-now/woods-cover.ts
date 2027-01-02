/* @layer bridge-wasm @kind logic */
import type { CoreWeather } from '../core-weather';
import { LOST_WOODS, WOODS_MIST } from './weather-now.constants';
import type { WeatherParts } from './weather-now.type';

const woodsCover = ({ area, place }: CoreWeather, { mist, canopy }: WeatherParts): { mist?: number; canopy?: number } => {
  if (area !== LOST_WOODS || place !== 'open') return {};
  return { mist: mist ? WOODS_MIST : 0, canopy: canopy ? 1 : 0 };
};

export { woodsCover };
