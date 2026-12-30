/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import type { GlPass } from '../../shadow-casting/gl-passes';
import { CLASS_FRAG, DISTANCE_FRAG, FALL_FRAG, FALL_SPREAD_FRAG, FIELD_FRAG, HEIGHT_FRAG, JOIN_FRAG, MIRROR_FADE_FRAG, MIRROR_FRAG, SPREAD_FRAG } from '../water-shaders';
import type { FieldPasses } from './water-field.type';

const hasAll = (passes: Record<keyof FieldPasses, GlPass | null>): passes is FieldPasses => Object.values(passes).every((pass) => pass !== null);

const createFieldPasses = (gl: WebGL2RenderingContext, quad: WebGLBuffer): FieldPasses | null => {
  const make = (shader: string): GlPass | null => createPass(gl, quad, shader);
  const passes = {
    classes: make(CLASS_FRAG), join: make(JOIN_FRAG), distance: make(DISTANCE_FRAG), spread: make(SPREAD_FRAG), field: make(FIELD_FRAG),
    heights: make(HEIGHT_FRAG), mirror: make(MIRROR_FRAG), fade: make(MIRROR_FADE_FRAG), falls: make(FALL_FRAG), pools: make(FALL_SPREAD_FRAG),
  };
  return hasAll(passes) ? passes : null;
};

export { createFieldPasses };
