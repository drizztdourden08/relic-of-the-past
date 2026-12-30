/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import { GROVE_AIR_FRAG } from './grove-air-frag';
import { GROVE_LOOK_FRAG } from './grove-look-frag';
import type { GrovePasses } from './grove.type';

const createGrovePasses = (gl: WebGL2RenderingContext, quad: WebGLBuffer): GrovePasses | null => {
  const air = createPass(gl, quad, GROVE_AIR_FRAG), look = createPass(gl, quad, GROVE_LOOK_FRAG);
  return air && look ? { air, look } : null;
};

export { createGrovePasses };
