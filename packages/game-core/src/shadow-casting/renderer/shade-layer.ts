/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../gl-passes';
import type { Layer } from '../gl-passes';
import { CAST_SCALE } from './renderer.constants';
import type { Renderer } from './renderer-state.type';

const shadeLayer = ({ gl, quality }: Renderer, known: Layer | null, { width, height }: { width: number; height: number }): Layer => {
  const scale = CAST_SCALE[quality];
  const layer = fitLayer(gl, known, Math.round(width * scale), Math.round(height * scale));
  gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  return layer;
};

export { shadeLayer };
