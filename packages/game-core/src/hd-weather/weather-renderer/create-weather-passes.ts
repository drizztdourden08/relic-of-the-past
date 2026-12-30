/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import { RAIN_FRAG, STORM_LIGHT_FRAG, STORM_PICTURE_FRAG } from '../weather-gl';
import type { WeatherPasses } from './weather-renderer.type';

const createWeatherPasses = (gl: WebGL2RenderingContext, quad: WebGLBuffer): WeatherPasses | null => {
  const light = createPass(gl, quad, STORM_LIGHT_FRAG);
  const picture = createPass(gl, quad, STORM_PICTURE_FRAG);
  const rain = createPass(gl, quad, RAIN_FRAG);
  return light && picture && rain ? { light, picture, rain } : null;
};

export { createWeatherPasses };
