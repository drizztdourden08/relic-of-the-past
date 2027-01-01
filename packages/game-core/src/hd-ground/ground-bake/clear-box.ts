/* @layer bridge-wasm @kind logic */
import type { GroundBake, PixelBox } from './ground-bake.type';

const clearBox = (gl: WebGL2RenderingContext, { layers: { baked, under } }: GroundBake, box: PixelBox): void => {
  gl.enable(gl.SCISSOR_TEST);
  gl.scissor(...box);
  gl.clearColor(0, 0, 0, 0);
  for (const { framebuffer } of baked === under ? [baked] : [baked, under]) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.clear(gl.COLOR_BUFFER_BIT);
  }
  gl.disable(gl.SCISSOR_TEST);
};

export { clearBox };
