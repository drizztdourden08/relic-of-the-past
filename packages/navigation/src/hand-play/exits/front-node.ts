/* @layer bridge-wasm @kind logic */
import type { WalkFloor, WalkNode } from '@rotp/game-core';
import { STAND_SIDES, WALK_STEP } from '../hand-play.constants';
import { CLEAR_CELLS, DOOR_FRAME_CELLS, FLOORS, FRONT_REACH } from './exits.constants';
import type { ExitPass, ExitSource } from './exits.type';

const laneNode = ({ tile, walk }: ExitSource, { base, ground: { field, routes } }: ExitPass, floor: WalkFloor, side: number): WalkNode | null => {
  const step = WALK_STEP[walk];
  for (let back = 1; back <= FRONT_REACH; back += 1) {
    const row = base.row + tile.row - step.row * back + Math.abs(step.col) * side;
    const col = base.col + tile.col - step.col * back + Math.abs(step.row) * side;
    const node = routes.nodeAt(row, col, floor);
    if (node) return node;
    if (back > DOOR_FRAME_CELLS && !CLEAR_CELLS.includes(field.cellAt(floor, row, col))) return null;
  }
  return null;
};

const frontNode = (source: ExitSource, pass: ExitPass): WalkNode | null => {
  const { base, ground: { routes } } = pass;
  if (source.door) {
    const [node] = STAND_SIDES.flatMap((side) => FLOORS.flatMap((floor) => laneNode(source, pass, floor, side) ?? []));
    return node ?? null;
  }
  const [node] = source.fronts.flatMap(({ row, col }) => routes.nodeAt(base.row + row, base.col + col) ?? []);
  return node ?? null;
};

export { frontNode };
