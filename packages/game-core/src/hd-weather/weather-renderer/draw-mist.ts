/* @layer bridge-wasm @kind logic */
import type { GlPass } from '../../shadow-casting/gl-passes';
import type { WeatherState } from '../weather-now';
import { mistInputs } from './mist-inputs';
import { rainVectors } from './rain-vectors';
import type { AirDrawing } from './weather-renderer.type';

const drawMist = (pass: GlPass, state: WeatherState, { gl, world, size, share, mask, lit }: AirDrawing): void => {
  if (state.mist <= 0) return;
  const { box, floats, vectors } = rainVectors(state, world, size), mist = mistInputs(state);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  pass.run({
    target: { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight }, box, isFlipped: true,
    textures: { u_mask: mask, u_lit: lit },
    floats: { ...floats, ...mist.floats, u_share: share }, vectors: { ...vectors, ...mist.vectors },
  });
  gl.disable(gl.BLEND);
};

export { drawMist };
