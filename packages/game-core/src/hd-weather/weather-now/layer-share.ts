/* @layer bridge-wasm @kind logic */
import type { CoreWeather, WeatherKind } from '../core-weather';
import { FADE_PER_MS, NO_AREA } from './weather-now.constants';
import type { LayerStep } from './weather-now.type';

const layerShare = (kind: WeatherKind, before: number, { area, hidden }: CoreWeather, { passed, wanted }: LayerStep): number => {
  if (area === NO_AREA) return 0;
  const target = wanted ?? (hidden.has(kind) ? 1 : 0);
  if (kind === 'rain' && target > 0) return 1;
  const step = passed * FADE_PER_MS;
  return before < target ? Math.min(target, before + step) : Math.max(target, before - step);
};

export { layerShare };
