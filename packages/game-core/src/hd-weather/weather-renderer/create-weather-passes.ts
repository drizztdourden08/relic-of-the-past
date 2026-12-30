/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import { rainFrag, STORM_LIGHT_FRAG, STORM_PICTURE_FRAG } from '../weather-gl';
import type { WeatherPasses } from './weather-renderer.type';

const createWeatherPasses = (gl: WebGL2RenderingContext, quad: WebGLBuffer): WeatherPasses | null => {
  const light = createPass(gl, quad, STORM_LIGHT_FRAG);
  const picture = createPass(gl, quad, STORM_PICTURE_FRAG);
  const rain = createPass(gl, quad, rainFrag(false));
  return light && picture && rain ? { light, picture, rain } : null;
};

export { createWeatherPasses };
