/* @layer bridge-wasm @kind logic */
import { CANOPY_SKY_FRAG } from '../weather-gl';
import { skyPassOf } from './sky-pass-of';

const makeCanopySky = skyPassOf({
  frag: CANOPY_SKY_FRAG,
  isShown: ({ canopy }) => canopy > 0,
  extrasOf: ({ canopy }) => ({ floats: { u_canopy: canopy } }),
});

export { makeCanopySky };
