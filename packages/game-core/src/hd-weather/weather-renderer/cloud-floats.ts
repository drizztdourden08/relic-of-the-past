/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';
import { CLOUD_DEEP, CLOUD_GROWTH } from './weather-renderer.constants';

const cloudFloats = ({ clouds, gloom, canopy, dusk, isDarkWorld }: WeatherState): Record<string, number> => {
  const gone = Math.max(0, gloom * 2 - 1), grown = Math.min(1, gloom * 2);
  const deep = CLOUD_DEEP.day + (CLOUD_DEEP.night - CLOUD_DEEP.day) * dusk;
  return {
    u_deep: deep * (1 - (1 - CLOUD_DEEP.underLeaves) * canopy),
    u_clouds: clouds * (1 + (CLOUD_GROWTH.thicker - 1) * grown) * (1 - gone),
    u_gloom: (isDarkWorld ? 1 : 0) + CLOUD_GROWTH.wider * grown,
  };
};

export { cloudFloats };
