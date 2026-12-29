/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import type { SceneSlot } from './renderer.type';

const createSlot = (gl: WebGL2RenderingContext): SceneSlot => ({
  scene: null,
  textures: { surface: createTexture(gl, gl.NEAREST), plan: createTexture(gl), marks: createTexture(gl, gl.NEAREST) },
  layers: { raw: null, light: null, shade: null, lamps: null },
  baked: { sun: '', lamps: false },
});

export { createSlot };
