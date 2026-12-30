/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';
import { woods } from '../woods';
import type { WoodsTextures } from '../woods';

const canopyInputs = (own: WoodsTextures, { canopy, area, time }: WeatherState) => {
  const crowns = canopy > 0 ? woods.crowns(area, time) : null, { textures, land } = own.crowns(crowns);
  return { textures, vectors: { u_land: land }, floats: { u_canopy: canopy, u_hasCrowns: crowns ? 1 : 0 } };
};

export { canopyInputs };
