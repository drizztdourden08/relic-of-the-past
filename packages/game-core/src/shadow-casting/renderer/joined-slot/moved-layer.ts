/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../gl-passes';
import type { JoinedSlot } from './joined-slot.type';

interface LayerMove {
  layer: Layer;
  sort: string;
  create: () => Layer;
  across: number;
  down: number;
  half?: number;
}

const movedLayer = (gl: WebGL2RenderingContext, spares: JoinedSlot['spares'], { layer, sort, create, across, down, half = layer.height }: LayerMove): Layer => {
  const { width, height } = layer, key = `${sort} ${width}x${height}`, next = spares.get(key) ?? create();
  gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, next.framebuffer);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, layer.framebuffer);
  const left = Math.max(0, across), top = Math.max(0, down), right = Math.min(width, width + across), bottom = Math.min(half, half + down);
  for (let from = 0; right > left && bottom > top && from < height; from += half) {
    gl.blitFramebuffer(left, from + top, right, from + bottom, left - across, from + top - down, right - across, from + bottom - down, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  spares.set(key, layer);
  return next;
};

export { movedLayer };
