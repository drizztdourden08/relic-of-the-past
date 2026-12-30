/* @layer bridge-wasm @kind logic */
import type { CoreWeather } from '../core-weather';
import { CLOUD_FADE_PER_MS, FIRST_SPECIAL_AREA, NO_AREA } from './weather-now.constants';

const isUnderOpenSky = ({ area, isCovered }: CoreWeather): boolean => area !== NO_AREA && area < FIRST_SPECIAL_AREA && !isCovered;

const cloudShare = (before: number, core: CoreWeather, passed: number): number => {
  if (core.area === NO_AREA) return 0;
  const step = passed * CLOUD_FADE_PER_MS;
  return isUnderOpenSky(core) ? Math.min(1, before + step) : Math.max(0, before - step);
};

export { cloudShare };
