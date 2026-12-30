/* @layer bridge-wasm @kind logic */
import { AIR_PASSES } from './air-passes';
import type { Doors, MakePass } from './doors.type';
import { GLOW_PASSES } from './glow-passes';
import { GROUND_PASSES } from './ground-passes';
import { SKY_PASSES } from './sky-passes';

const openDoors = (gl: WebGL2RenderingContext, quad: WebGLBuffer): Doors => {
  const made = <T>(makers: readonly MakePass<T>[]): T[] => makers.flatMap((make) => make(gl, quad) ?? []);
  return { ground: made(GROUND_PASSES), sky: made(SKY_PASSES), glow: made(GLOW_PASSES), air: made(AIR_PASSES) };
};

export { openDoors };
