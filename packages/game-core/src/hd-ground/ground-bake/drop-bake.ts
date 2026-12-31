/* @layer bridge-wasm @kind logic */
import { destroyFBO } from '../../webgl/gl-helpers';
import type { GroundBake } from './ground-bake.type';

const dropBake = (gl: WebGL2RenderingContext, { kinds, entries, clean, wallInks, surface, layers }: GroundBake): void => {
  for (const { framebuffer, texture } of Object.values(layers)) if (framebuffer) destroyFBO(gl, { framebuffer, texture });
  for (const texture of new Set([kinds, entries, clean, wallInks, surface])) gl.deleteTexture(texture);
};

export { dropBake };
