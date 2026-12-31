/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import { createTexture } from '../../webgl/gl-helpers';
import { createFieldPasses } from '../water-field';
import { createRipples } from '../water-ripples';
import { surfaceFrag } from '../water-shaders';
import type { WaterGl } from './water-renderer.type';

const openWaterGl = (gl: WebGL2RenderingContext, quad: WebGLBuffer): WaterGl | null => {
  const bakes = createFieldPasses(gl, quad);
  const surface = createPass(gl, quad, surfaceFrag(false)), relief = createPass(gl, quad, surfaceFrag(true));
  if (!bakes || !surface || !relief) return null;
  const numbers = (): WebGLTexture => createTexture(gl, gl.NEAREST);
  return { gl, bakes, surface, relief, entries: numbers(), palette: numbers(), stamps: numbers(), kinds: numbers(), ripples: createRipples(gl, quad), effects: 'all', fields: new Map(), joined: { standing: null, coming: null } };
};

export { openWaterGl };
