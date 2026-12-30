/* @layer bridge-wasm @kind logic */
import { CANOPY_SKY_FRAG } from '../weather-gl';
import { canopyInputs } from '../weather-renderer';
import { createWoodsTextures } from '../woods';
import { skyPassOf } from './sky-pass-of';

const makeCanopySky = skyPassOf({
  frag: CANOPY_SKY_FRAG,
  isShown: ({ canopy }) => canopy > 0,
  begin: (gl) => {
    const own = createWoodsTextures(gl);
    return { extrasOf: (state) => canopyInputs(own, state), dispose: own.dispose };
  },
});

export { makeCanopySky };
