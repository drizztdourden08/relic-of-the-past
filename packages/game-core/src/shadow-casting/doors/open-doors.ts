/* @layer bridge-wasm @kind logic */
import { buildLater } from '../../webgl/program-build';
import { AIR_PASSES } from './air-passes';
import type { DoorInputs, DoorPass, Doors, MakePass } from './doors.type';
import { GLOW_PASSES } from './glow-passes';
import { GROUND_PASSES } from './ground-passes';
import { SKY_PASSES } from './sky-passes';

const openDoors = (gl: WebGL2RenderingContext, quad: WebGLBuffer): Doors => {
  const made = <T>(makers: readonly MakePass<T>[]): T[] => makers.flatMap((make) => make(gl, quad) ?? []);
  const later = <T extends DoorPass>(makers: readonly MakePass<T>[]): T[] => makers.flatMap((make) => {
    const { made: pass, isReady } = buildLater(() => make(gl, quad));
    return pass ? { ...pass, prepareExit: pass.prepareExit && (() => { if (isReady()) pass.prepareExit?.(); }), isNeeded: (inputs: DoorInputs) => isReady() && pass.isNeeded(inputs) } : [];
  });
  return { ground: later(GROUND_PASSES), sky: later(SKY_PASSES), glow: made(GLOW_PASSES), air: later(AIR_PASSES) };
};

export { openDoors };
