/* @layer bridge-wasm @kind logic */
import type { GlPass } from '../../shadow-casting/gl-passes';
import type { WeatherState } from '../weather-now';
import { woods } from '../woods';
import { mistInputs } from './mist-inputs';
import { mistyLand } from './misty-land';
import { rainVectors } from './rain-vectors';
import type { AirDrawing } from './weather-renderer.type';

const drawMist = (pass: GlPass, state: WeatherState, { gl, share, mask, lit, own, feet, ...air }: AirDrawing): void => {
  const standing = state.mist > 0 ? woods.standing(state.area, state.time) : null;
  if (!standing) return;
  const { box, floats, vectors } = rainVectors(state, air), mist = mistInputs(state, feet), { textures, land } = own.standing(standing);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  pass.run({
    target: { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight }, box, isFlipped: true,
    textures: { u_mask: mask, u_lit: lit, ...textures }, lists: mist.lists,
    floats: { ...floats, ...mist.floats, u_share: share }, vectors: { ...vectors, ...mist.vectors, u_land: land, u_misty: mistyLand(state.area) },
  });
  gl.disable(gl.BLEND);
};

export { drawMist };
