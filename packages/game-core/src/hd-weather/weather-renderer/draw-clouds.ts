/* @layer bridge-wasm @kind logic */
import { cloudFloats } from './cloud-floats';
import { rainVectors } from './rain-vectors';
import type { WeatherFrame, WeatherGl } from './weather-renderer.type';

const drawClouds = ({ gl, passes, mask }: WeatherGl, { state, mask: size, share, ...air }: WeatherFrame): void => {
  if (state.clouds <= 0) return;
  const { box, floats, vectors } = rainVectors(state, { ...air, size });
  const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  passes.clouds.run({ target, box, isFlipped: true, vectors, textures: { u_mask: mask }, floats: { ...floats, ...cloudFloats(state), u_share: share } });
  gl.disable(gl.BLEND);
};

export { drawClouds };
