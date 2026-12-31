/* @layer bridge-wasm @kind logic */
import type { Layer } from './gl-pass.type';
import type { CopyMove } from './moved-layer.type';

const copyMoved = (gl: WebGL2RenderingContext, layer: Layer, next: Layer, { across, down, half = layer.height }: CopyMove): void => {
  const { width, height } = layer;
  gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, next.framebuffer);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, layer.framebuffer);
  const left = Math.max(0, across), top = Math.max(0, down), right = Math.min(width, width + across), bottom = Math.min(half, half + down);
  for (let from = 0; right > left && bottom > top && from < height; from += half) {
    gl.blitFramebuffer(left, from + top, right, from + bottom, left - across, from + top - down, right - across, from + bottom - down, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
};

export { copyMoved };
