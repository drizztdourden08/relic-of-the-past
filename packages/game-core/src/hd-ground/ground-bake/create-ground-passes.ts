/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import type { GlPass } from '../../shadow-casting/gl-passes';
import {
  BEND_FRAG, CALM_FRAG, CLIFF_FRAG, CLOSE_FRAG, FLAT_FRAG, FLOOR_FRAG, FOOT_FRAG, GROUND_FIELD_FRAG, highFrag, joinFrag, LAND_FRAG, ROOM_WALL_FRAG, SAND_FRAG, SETTLE_FRAG, SHORE_FRAG,
  SORT_FRAG, STONE_FRAG, TONE_FRAG, tuftFrag,
} from '../ground-shaders';
import type { GroundPasses, PassName } from './ground-bake.type';

const hasAll = (passes: Record<PassName, GlPass | null>): passes is GroundPasses => Object.values(passes).every((pass) => pass !== null);

const createGroundPasses = (gl: WebGL2RenderingContext, quad: WebGLBuffer): GroundPasses | null => {
  const make = (shader: string): GlPass | null => createPass(gl, quad, shader);
  const passes = {
    sort: make(SORT_FRAG), field: make(GROUND_FIELD_FRAG), land: make(LAND_FRAG),
    flat: make(FLAT_FRAG), tuft: make(tuftFrag(false)), high: make(highFrag(false)), foot: make(FOOT_FRAG),
    close: make(CLOSE_FRAG), sand: make(SAND_FRAG), stone: make(STONE_FRAG), shore: make(SHORE_FRAG), floor: make(FLOOR_FRAG),
    calm: make(CALM_FRAG), bend: make(BEND_FRAG), settle: make(SETTLE_FRAG), tone: make(TONE_FRAG), joinFirst: make(joinFrag(false)), joinLast: make(joinFrag(true)),
    cliff: make(CLIFF_FRAG), roomWall: make(ROOM_WALL_FRAG),
  };
  return hasAll(passes) ? passes : null;
};

export { createGroundPasses };
