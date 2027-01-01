/* @layer bridge-wasm @kind logic */
import type { CoreWeather, WeatherKind } from '../core-weather';
import { FADE_PER_MS, NO_AREA } from './weather-now.constants';

const layerShare = (kind: WeatherKind, before: number, { area, hidden }: CoreWeather, passed: number): number => {
  if (area === NO_AREA) return 0;
  if (!hidden.has(kind)) return Math.max(0, before - passed * FADE_PER_MS);
  return kind === 'canopy' || kind === 'mist' ? Math.min(1, before + passed * FADE_PER_MS) : 1;
};

export { layerShare };
