/* @layer bridge-wasm @kind logic */
import { QUARTER_PX } from './area-ground.constants';
import { GRID } from './hand-play.constants';
import type { QuarterFlood, WalkGround } from './hand-play.type';
import { isReached } from './is-reached';

const areaGround = (floods: readonly QuarterFlood[]): WalkGround => {
  const origin = {
    x: Math.min(...floods.map((flood) => flood.origin.x)),
    y: Math.min(...floods.map((flood) => flood.origin.y)),
  };
  const quarterAt = (row: number, col: number): QuarterFlood | undefined => floods.find((flood) =>
    flood.origin.y === origin.y + Math.floor(row / GRID) * QUARTER_PX
    && flood.origin.x === origin.x + Math.floor(col / GRID) * QUARTER_PX);
  return {
    origin,
    span: floods.length > 1 ? GRID * 2 : GRID,
    isReached: ({ row, col }) =>
      isReached(quarterAt(row, col)?.run?.result.reachable ?? [], row % GRID, col % GRID),
  };
};

export { areaGround };
