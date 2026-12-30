/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';
import { woods } from '../woods';
import type { WoodsTextures } from '../woods';

const standingInputs = (own: WoodsTextures, { area, wet, time }: WeatherState, blank: WebGLTexture) => {
  const standing = wet > 0 ? woods.standing(area, time) : null;
  if (!standing) return { textures: { u_standing: blank }, vectors: { u_land: [0, 0, 0, 0] } };
  const { textures, land } = own.standing(standing);
  return { textures: { u_standing: textures.u_standing ?? blank }, vectors: { u_land: land } };
};

export { standingInputs };
