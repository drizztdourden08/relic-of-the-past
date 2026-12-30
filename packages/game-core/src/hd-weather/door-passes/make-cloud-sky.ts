/* @layer bridge-wasm @kind logic */
import { CLOUD_SKY_FRAG } from '../weather-gl';
import { cloudFloats } from '../weather-renderer';
import { skyPassOf } from './sky-pass-of';

const makeCloudSky = skyPassOf({
  frag: CLOUD_SKY_FRAG,
  isShown: ({ clouds }) => clouds > 0,
  begin: () => ({ extrasOf: (state) => ({ floats: cloudFloats(state) }) }),
});

export { makeCloudSky };
