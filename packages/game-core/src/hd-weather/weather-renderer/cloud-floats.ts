/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';
import { CLOUD_DEEP, CLOUD_REACH } from './weather-renderer.constants';

const cloudFloats = ({ clouds, cover, gloom, canopy, dusk, isDarkWorld }: WeatherState): Record<string, number> => {
  const gone = Math.max(0, gloom * 2 - 1), flat = Math.max(dusk, canopy), { perCover, bend, inRain } = CLOUD_DEEP;
  const byDay = perCover * cover, flattened = CLOUD_DEEP.flat * cover ** bend;
  return {
    u_deep: byDay + (flattened - byDay) * flat,
    u_clouds: clouds * (1 - gone * (1 - inRain)),
    u_cover: CLOUD_REACH.perCover * (cover - CLOUD_REACH.usual) + (isDarkWorld ? CLOUD_REACH.darkWorld : 0),
  };
};

export { cloudFloats };
