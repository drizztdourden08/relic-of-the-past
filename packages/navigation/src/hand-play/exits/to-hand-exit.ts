/* @layer bridge-wasm @kind logic */
import type { GridPos, WalkNode } from '@rotp/game-core';
import { DOOR_STATES, HOLE_ORIGIN } from '../hand-play.constants';
import type { HandExit, HandExitState, HandStand } from '../hand-play.type';
import type { WayBlocker } from '../obstacles/obstacles.type';
import { tilePixel } from '../tile-pixel';
import { CRACKED_DOOR_TYPE, CURTAIN_DOOR_TYPE, NO_STAND, WATCHED_DOOR_TYPE } from './exits.constants';
import { frontNode } from './front-node';
import type { ExitApproach, ExitPass, ExitSource } from './exits.type';

const standOf = ({ base, ground: { routes } }: ExitPass, node: WalkNode): HandStand => ({
  standTile: { row: node.row - base.row, col: node.col - base.col },
  standPosition: node.at,
  standFloor: node.floor === 0 ? 'upper' : 'lower',
  reachable: true,
  needsLedgeHop: routes.pathTo(node).some(({ kind }) => kind === 'hop'),
  steps: routes.costOf(node),
});

const shutState = ({ door }: ExitSource): HandExitState => {
  if (!door) return 'blocked';
  if (door.nativeType === CRACKED_DOOR_TYPE) return 'bombable';
  if (door.nativeType === WATCHED_DOOR_TYPE) return 'shutter';
  return door.nativeType === CURTAIN_DOOR_TYPE ? 'needs-item' : DOOR_STATES[door.kind];
};

const stateOf = (source: ExitSource, approach: ExitApproach | null, blockers: readonly WayBlocker[], pass: ExitPass): HandExitState => {
  if (approach) return 'open';
  if (source.isShut) return shutState(source);
  if (source.origin === 'ow-entrance' && pass.isEventPending && blockers.length === 0) return 'closed';
  return blockers.some(({ needs, has }) => needs !== null && has !== true) ? 'needs-item' : 'blocked';
};

const blockersOf = (
  { fronts, goals = fronts, isShut }: ExitSource, { base, obstacles }: ExitPass, hasStand: boolean,
): readonly WayBlocker[] => {
  if (hasStand && isShut) return [];
  return obstacles(goals.map(({ row, col }): GridPos => ({ row: base.row + row, col: base.col + col }))) ?? [];
};

const lackedItems = (inTheWay: readonly WayBlocker[]): string[] =>
  [...new Set(inTheWay.flatMap(({ needs, has }) => (needs && has !== true ? [needs] : [])))];

const isReached = ({ reachable }: HandStand, approach: ExitApproach | null, origin: ExitSource['origin']): boolean =>
  reachable && (approach !== null || origin !== HOLE_ORIGIN);

const toHandExit = (source: ExitSource, pass: ExitPass): HandExit => {
  const { id, kind, origin, side, label, tile, sameRoom } = source;
  const { base, ground } = pass;
  const approach = source.approach();
  const node = approach?.stand ?? frontNode(source, pass);
  const inTheWay = approach ? [] : blockersOf(source, pass, node !== null);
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
    reachable: isReached(stand, approach, origin),
    target: source.target,
    state,
    requirements: lackedItems(inTheWay),
    inTheWay,
    opens: approach ? null : source.opens ?? null,
    sameRoom,
  };
};

export { toHandExit };
