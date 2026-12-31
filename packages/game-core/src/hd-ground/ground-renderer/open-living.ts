/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import { highFrag, tuftFrag } from '../ground-shaders';
import { createPress } from '../ground-sway';
import type { Living } from './ground-renderer.type';

const openLiving = (gl: WebGL2RenderingContext, quad: WebGLBuffer): Living | null => {
  const tuft = createPass(gl, quad, tuftFrag(true)), high = createPass(gl, quad, highFrag(true)), press = createPress(gl, quad);
  return tuft && high && press ? { tuft, high, press, layer: null } : null;
};

export { openLiving };
