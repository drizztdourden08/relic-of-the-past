/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import type { GlPass } from '../../shadow-casting/gl-passes';
import { FLAT_FRAG, FOOT_FRAG, GROUND_FIELD_FRAG, highFrag, LAND_FRAG, SORT_FRAG, tuftFrag } from '../ground-shaders';
import type { GroundPasses, PassName } from './ground-bake.type';

const hasAll = (passes: Record<PassName, GlPass | null>): passes is GroundPasses => Object.values(passes).every((pass) => pass !== null);

const createGroundPasses = (gl: WebGL2RenderingContext, quad: WebGLBuffer): GroundPasses | null => {
  const make = (shader: string): GlPass | null => createPass(gl, quad, shader);
  const passes = {
    sort: make(SORT_FRAG), field: make(GROUND_FIELD_FRAG), land: make(LAND_FRAG),
    flat: make(FLAT_FRAG), tuft: make(tuftFrag(false)), high: make(highFrag(false)), foot: make(FOOT_FRAG),
  };
  return hasAll(passes) ? passes : null;
};

export { createGroundPasses };
