/* @layer bridge-wasm @kind logic */
import { CANOPY_SKY_FRAG } from '../weather-gl';
import { skyPassOf } from './sky-pass-of';

const makeCanopySky = skyPassOf({
  frag: CANOPY_SKY_FRAG,
  isShown: ({ canopy }) => canopy > 0,
  extrasOf: ({ canopy }, { place, scene, slot }) => ({
    floats: { u_canopy: canopy },
    vectors: { u_area: [place.left, place.top], u_size: [scene.width, scene.height] },
    textures: { u_marks: slot.textures.marks },
  }),
});

export { makeCanopySky };
