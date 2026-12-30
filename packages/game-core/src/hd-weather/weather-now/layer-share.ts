/* @layer bridge-wasm @kind logic */
import type { CoreWeather, WeatherKind } from '../core-weather';
import { FADE_PER_MS, NO_AREA } from './weather-now.constants';

const layerShare = (kind: WeatherKind, before: number, { area, hidden }: CoreWeather, passed: number): number => {
  if (area === NO_AREA) return 0;
  return hidden.has(kind) ? 1 : Math.max(0, before - passed * FADE_PER_MS);
};

export { layerShare };
