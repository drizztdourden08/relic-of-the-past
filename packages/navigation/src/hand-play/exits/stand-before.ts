/* @layer bridge-wasm @kind logic */
import type { WalkNode } from '@rotp/game-core';
import type { WalkGround, WalkWayOut } from '../routes/walk-routes.type';
import { STANDING_CELLS } from './exits.constants';

const standBefore = ({ field, routes }: WalkGround, { node: last, walk }: WalkWayOut): WalkNode => {
  const holds = (node: WalkNode): boolean =>
    !node.inDoorway && STANDING_CELLS.includes(field.cellAt(node.floor, node.row, node.col));
  let node = last;
  for (const step of routes.pathTo(last).reverse()) {
    if (holds(node) || step.walk !== walk || step.kind !== 'step') break;
    node = step.from;
  }
  return node;
};

export { standBefore };
