/* @layer bridge-wasm @kind logic */
import type { SimDoor } from '../../simulation/types/interactable.type';
import { DOOR_DEPTH } from '../hand-play.constants';
import { doorFront } from './door-front';
import { DOOR_KINDS, DOOR_LANE_SLACK } from './exits.constants';
import type { WayTest } from './exits.type';

const doorWay = (door: SimDoor): WayTest => {
  const { walk: way, axis, tile, depth } = doorFront(door);
  const across = axis === 'col' ? 'row' : 'col';
  return ({ node, walk, edge }) => walk === way && DOOR_KINDS.includes(edge.kind)
    && Math.abs(node[axis] - tile[axis]) <= DOOR_LANE_SLACK && Math.abs(node[across] - depth) <= DOOR_DEPTH;
};

export { doorWay };
