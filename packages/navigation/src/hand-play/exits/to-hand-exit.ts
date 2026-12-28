/* @layer bridge-wasm @kind logic */
import type { GridPos, WalkNode } from '@rotp/game-core';
import { DOOR_STATES } from '../hand-play.constants';
import type { HandExit, HandExitState, HandStand } from '../hand-play.type';
import type { WayBlocker } from '../obstacles/obstacles.type';
import { UNROUTED } from '../routes/walk-routes.constants';
import { tilePixel } from '../tile-pixel';
import { CRACKED_DOOR_TYPE, CURTAIN_DOOR_TYPE } from './exits.constants';
import type { ExitApproach, ExitPass, ExitSource } from './exits.type';

const NO_STAND: HandStand = {
  standTile: null, standPosition: null, standFloor: null, reachable: false, needsLedgeHop: false, steps: null,
};

const standOf = ({ base, ground: { routes } }: ExitPass, node: WalkNode): HandStand => ({
  standTile: { row: node.row - base.row, col: node.col - base.col },
  standPosition: node.at,
  standFloor: node.floor === 0 ? 'upper' : 'lower',
  reachable: true,
  needsLedgeHop: routes.pathTo(node).some(({ kind }) => kind === 'hop'),
  steps: routes.costOf(node),
});

const frontOf = ({ fronts }: ExitSource, { base, ground: { routes } }: ExitPass): WalkNode | null => {
  for (const { row, col } of fronts) {
    const node = routes.nodeAt(base.row + row, base.col + col);
    if (node && routes.costOf(node) < UNROUTED) return node;
  }
  return null;
};

const shutState = ({ door }: ExitSource): HandExitState => {
  if (!door) return 'blocked';
  if (door.nativeType === CRACKED_DOOR_TYPE) return 'bombable';
  return door.nativeType === CURTAIN_DOOR_TYPE ? 'needs-item' : DOOR_STATES[door.kind];
};

const stateOf = (source: ExitSource, approach: ExitApproach | null, blockers: readonly WayBlocker[], pass: ExitPass): HandExitState => {
  if (approach) return 'open';
  if (source.isShut) return shutState(source);
  if (source.origin === 'ow-entrance' && pass.isEventPending && blockers.length === 0) return 'closed';
  return blockers.some(({ needs, has }) => needs !== null && has !== true) ? 'needs-item' : 'blocked';
};

const toHandExit = (source: ExitSource, pass: ExitPass): HandExit => {
  const { id, kind, origin, side, label, tile, sameRoom, fronts, goals = fronts } = source;
  const { base, ground } = pass;
  const approach = source.approach();
  const node = approach?.stand ?? frontOf(source, pass);
  const spots = goals.map(({ row, col }): GridPos => ({ row: base.row + row, col: base.col + col }));
  const inTheWay = approach || (node && source.isShut) ? [] : pass.obstacles(spots) ?? [];
  const state = stateOf(source, approach, inTheWay, pass);
  const stand = node ? standOf(pass, node) : NO_STAND;
  return {
    id,
    kind,
    origin,
    side,
    walk: approach?.walk ?? source.walk,
    label,
    tile,
    position: tilePixel(ground.origin, { row: base.row + tile.row, col: base.col + tile.col }),
    ...stand,
    target: source.target,
    state,
    requirements: [...new Set(inTheWay.flatMap(({ needs, has }) => (needs && has !== true ? [needs] : [])))],
    inTheWay,
    opens: approach ? null : source.opens ?? null,
    sameRoom,
  };
};

export { toHandExit };
