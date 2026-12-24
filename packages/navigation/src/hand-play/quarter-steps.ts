/* @layer bridge-wasm @kind logic */
import { GRID, HOP_STEPS, TILE_PX, UNREACHED } from './hand-play.constants';
import type { QuarterFlood, WalkGround } from './hand-play.type';
import { isReached } from './is-reached';

const quarterSteps = ({ origin, run }: QuarterFlood, ground: WalkGround, steps: Uint16Array): Uint16Array => {
  const rowBase = (origin.y - ground.origin.y) / TILE_PX;
  const colBase = (origin.x - ground.origin.x) / TILE_PX;
  const reachable = run?.result.reachable ?? [];
  return Uint16Array.from({ length: GRID * GRID }, (_, index) => {
    const row = Math.floor(index / GRID);
    const col = index % GRID;
    const walked = steps[(rowBase + row) * ground.span + colBase + col] ?? UNREACHED;
    return walked === UNREACHED && isReached(reachable, row, col) ? HOP_STEPS : walked;
  });
};

export { quarterSteps };
