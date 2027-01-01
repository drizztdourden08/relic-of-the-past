/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import type { SceneSlot } from './renderer.type';

const createSlot = (gl: WebGL2RenderingContext): SceneSlot => ({
  scene: null,
  textures: {
    surface: createTexture(gl, gl.NEAREST), plan: createTexture(gl), marks: createTexture(gl, gl.NEAREST), marksAndLand: createTexture(gl, gl.NEAREST),
    tint: createTexture(gl), glass: createTexture(gl), added: createTexture(gl, gl.NEAREST), windows: createTexture(gl),
  },
  layers: { raw: null, light: null, seam: null, shape: null, flash: null, shade: null, tint: null, lamps: null, beams: null },
  baked: { pending: null, light: '', seam: '', flash: '', lamps: '', beams: '' }, shownFrom: null, goneFrom: null,
});

export { createSlot };
