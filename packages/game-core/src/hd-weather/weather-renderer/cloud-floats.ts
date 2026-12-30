/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';
import { CLOUD_GROWTH } from './weather-renderer.constants';

const cloudFloats = ({ clouds, gloom, isDarkWorld }: WeatherState): Record<string, number> => {
  const gone = Math.max(0, gloom * 2 - 1), grown = Math.min(1, gloom * 2);
  return { u_clouds: clouds * (1 + (CLOUD_GROWTH.thicker - 1) * grown) * (1 - gone), u_gloom: (isDarkWorld ? 1 : 0) + CLOUD_GROWTH.wider * grown };
};

export { cloudFloats };
