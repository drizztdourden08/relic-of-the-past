/* @layer bridge-wasm @kind logic */
import type { WalkFloor } from '@rotp/game-core';
import { contiguousRuns } from '../../pathfinding/flood-fill/contiguous-runs';
import { GRID } from '../hand-play.constants';
import { INDOOR_SIDES, OUTDOOR_SIDES, SHUT_CELLS } from './exits.constants';
import type { BorderRun, BorderSide, ExitPass } from './exits.type';
import { voidCells } from './void-cells';

const isInnerSeam = ({ side }: BorderSide, { base, isSplit }: ExitPass): boolean => {
  if (!isSplit) return false;
  if (side === 'north' || side === 'west') return (side === 'north' ? base.row : base.col) > 0;
  return (side === 'south' ? base.row : base.col) === 0;
};

const runsOf = (side: BorderSide, floor: WalkFloor, pass: ExitPass): BorderRun[] => {
  const { ground: { field }, base, indoors } = pass;
  const isSeam = isInnerSeam(side, pass);
  const lines = isSeam ? side.seam : side.outer;
  const empty = indoors ? voidCells(field, floor) : null;
  const isPassable = (line: number, lane: number): boolean => {
    const { row, col } = side.axis === 'row' ? { row: line, col: lane } : { row: lane, col: line };
    return !SHUT_CELLS.includes(field.cellAt(floor, base.row + row, base.col + col)) && !empty?.has(row * GRID + col);
  };
  const lanes = Array.from({ length: GRID }, (_unused, lane) => lane)
    .filter((lane) => (lane > 1 || side.axis === 'row' || base.row === 0) && lines.every((line) => isPassable(line, lane)));
  return contiguousRuns(lanes).flatMap((run) => (run[0] === undefined
    ? []
    : [{ side, floor, lines, isSeam, from: run[0], to: run.at(-1) ?? run[0] }]));
};

const borderRuns = (pass: ExitPass): BorderRun[] => (pass.indoors
  ? INDOOR_SIDES.flatMap((side) => [...runsOf(side, 0, pass), ...runsOf(side, 1, pass)])
  : OUTDOOR_SIDES.flatMap((side) => runsOf(side, 0, pass)));

export { borderRuns };
