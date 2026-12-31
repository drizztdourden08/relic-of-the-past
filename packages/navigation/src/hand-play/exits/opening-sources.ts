/* @layer bridge-wasm @kind logic */
import { roomTarget } from '../../crossings/resolve-target';
import type { WalkWayOut } from '../routes/walk-routes.type';
import { ADDED_ROOMS_FROM } from './beyond-door.constants';
import { doorFront } from './door-front';
import type { ExitPass, ExitSource } from './exits.type';
import { handTarget } from './hand-target';
import { isOuterDoor } from './is-outer-door';
import { ringFronts } from './ring-fronts';
import { wayApproach } from './way-approach';

const openingSource = ({ node, walk, edge: { room } }: WalkWayOut, { ground, base }: ExitPass): ExitSource[] => {
  if (room === null) return [];
  const { target, label } = roomTarget(room);
  const tile = { row: node.row - base.row, col: node.col - base.col };
  return [{
    id: `opening:${walk}:${room}`,
    kind: 'edge',
    origin: 'room-border',
    side: null,
    walk,
    label,
    tile,
    target: handTarget(target),
    sameRoom: false,
    fronts: ringFronts(tile),
    approach: () => wayApproach(ground, (way) => way.walk === walk && way.edge.kind === 'room' && way.edge.room === room),
  }];
};

const openingSources = (pass: ExitPass): ExitSource[] => {
  const { screenIndex, ground, doors } = pass;
  if (screenIndex < ADDED_ROOMS_FROM) return [];
  const taken = new Set<string>(doors.filter(isOuterDoor).map((door) => doorFront(door).walk));
  const openings = new Map(ground.waysOut
    .filter(({ walk, edge }) => edge.kind === 'room' && edge.room !== null && !taken.has(walk))
    .map((way) => [`${way.walk}:${way.edge.room}`, way] as const));
  return [...openings.values()].flatMap((way) => openingSource(way, pass));
};

export { openingSources };
