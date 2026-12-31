/* @layer bridge-wasm @kind logic */
import type { SimDoor } from '../../simulation/types/interactable.type';
import { OPPOSITE } from '../../simulator/room-doorways';
import { DOOR_DEPTH, SIDE_WALK } from '../hand-play.constants';
import { doorFront } from './door-front';
import { DOOR_KINDS, DOOR_LANE_SLACK } from './exits.constants';
import type { WayTest } from './exits.type';

const doorWay = (door: SimDoor, isBothWays: boolean): WayTest => {
  const { walk: way, axis, tile, depth, side } = doorFront(door);
  const ways = isBothWays ? [way, SIDE_WALK[OPPOSITE[side]]] : [way];
  const across = axis === 'col' ? 'row' : 'col';
  return ({ node, walk, edge }) => ways.includes(walk) && DOOR_KINDS.includes(edge.kind)
    && Math.abs(node[axis] - tile[axis]) <= DOOR_LANE_SLACK && Math.abs(node[across] - depth) <= DOOR_DEPTH;
};

export { doorWay };
