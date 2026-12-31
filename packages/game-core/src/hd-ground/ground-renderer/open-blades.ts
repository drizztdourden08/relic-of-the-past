/* @layer bridge-wasm @kind logic */
import { numberTexture } from '../../hd-water/water-field';
import { createPass } from '../../shadow-casting/gl-passes';
import { HUB_PICTURES, HUB_SIDE, hubSteps } from '../ground-blades';
import { BRASS_FRAG, HEDGEHOG_FRAG, STILL_HUB_FRAG, TRAP_SPARK_FRAG } from '../ground-shaders';
import type { BladePasses } from './ground-renderer.type';

const openBlades = (gl: WebGL2RenderingContext, quad: WebGLBuffer): BladePasses | null => {
  const brass = createPass(gl, quad, BRASS_FRAG), hedgehog = createPass(gl, quad, HEDGEHOG_FRAG), sparks = createPass(gl, quad, TRAP_SPARK_FRAG), still = createPass(gl, quad, STILL_HUB_FRAG);
  return brass && hedgehog && sparks && still ? { brass, hedgehog, sparks, still, hub: numberTexture(gl, { data: hubSteps(), width: HUB_SIDE, height: HUB_SIDE * HUB_PICTURES }) } : null;
};

export { openBlades };
