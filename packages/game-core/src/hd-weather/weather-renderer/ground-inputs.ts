/* @layer bridge-wasm @kind logic */
import { rainGround } from '../rain-ground';
import type { GroundTexture } from '../rain-ground';
import { weatherNow } from '../weather-now';
import type { WeatherState } from '../weather-now';

const groundInputs = (ground: GroundTexture, { area, rain, time }: WeatherState) => {
  const { texture, place } = ground.show(rain > 0 ? rainGround.at(area, time) : null);
  return { textures: { u_ground: texture }, vectors: { u_groundPlace: place }, floats: { u_waves: weatherNow.hasWaves(time) ? 1 : 0 } };
};

export { groundInputs };
