/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import { CLOUD_VEIL_FRAG, mistFrag, rainFrag, STORM_LIGHT_FRAG, STORM_PICTURE_FRAG } from '../weather-gl';
import type { WeatherPasses } from './weather-renderer.type';

const createWeatherPasses = (gl: WebGL2RenderingContext, quad: WebGLBuffer): WeatherPasses | null => {
  const light = createPass(gl, quad, STORM_LIGHT_FRAG);
  const picture = createPass(gl, quad, STORM_PICTURE_FRAG);
  const rain = createPass(gl, quad, rainFrag(false));
  const clouds = createPass(gl, quad, CLOUD_VEIL_FRAG);
  const mist = createPass(gl, quad, mistFrag(false));
  return light && picture && rain && clouds && mist ? { light, picture, rain, clouds, mist } : null;
};

export { createWeatherPasses };
