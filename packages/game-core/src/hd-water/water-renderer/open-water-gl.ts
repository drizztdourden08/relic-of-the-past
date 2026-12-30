/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import { createTexture } from '../../webgl/gl-helpers';
import { createFieldPasses } from '../water-field';
import { surfaceFrag } from '../water-shaders';
import type { WaterGl } from './water-renderer.type';

const openWaterGl = (gl: WebGL2RenderingContext, quad: WebGLBuffer): WaterGl | null => {
  const bakes = createFieldPasses(gl, quad);
  const surface = createPass(gl, quad, surfaceFrag(false)), relief = createPass(gl, quad, surfaceFrag(true));
  if (!bakes || !surface || !relief) return null;
  return { gl, bakes, surface, relief, entries: createTexture(gl, gl.NEAREST), palette: createTexture(gl, gl.NEAREST), fields: new Map() };
};

export { openWaterGl };
