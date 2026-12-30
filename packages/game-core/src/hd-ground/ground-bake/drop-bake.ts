/* @layer bridge-wasm @kind logic */
import { destroyFBO } from '../../webgl/gl-helpers';
import type { GroundBake } from './ground-bake.type';

const dropBake = (gl: WebGL2RenderingContext, { kinds, entries, surface, layers }: GroundBake): void => {
  for (const { framebuffer, texture } of Object.values(layers)) if (framebuffer) destroyFBO(gl, { framebuffer, texture });
  for (const texture of [kinds, entries, surface]) gl.deleteTexture(texture);
};

export { dropBake };
