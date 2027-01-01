/* @layer bridge-wasm @kind logic */
import type { CoreWeather, WeatherKind } from '../core-weather';
import { FADE_PER_MS, NO_AREA } from './weather-now.constants';

const layerShare = (kind: WeatherKind, before: number, { area, hidden }: CoreWeather, passed: number, target = hidden.has(kind) ? 1 : 0): number => {
  if (area === NO_AREA) return 0;
  if (kind === 'rain' && target > 0) return 1;
  const step = passed * FADE_PER_MS;
  return before < target ? Math.min(target, before + step) : Math.max(target, before - step);
};

export { layerShare };
