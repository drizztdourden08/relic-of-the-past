/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../shadow-casting/gl-passes';
import { createTexture, destroyFBO } from '../../webgl/gl-helpers';
import type { SnowGl } from './snow-paint.type';

const fitDepth = (snow: SnowGl, width: number, height: number): Layer => {
  const { gl, depth } = snow;
  if (depth?.width === width && depth.height === height) return depth;
  if (depth?.framebuffer) destroyFBO(gl, { framebuffer: depth.framebuffer, texture: depth.texture });
  const texture = createTexture(gl, gl.NEAREST), framebuffer = gl.createFramebuffer();
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, width, height, 0, gl.RGBA, gl.FLOAT, null);
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  snow.depth = { framebuffer, texture, width, height };
  return snow.depth;
};

export { fitDepth };
