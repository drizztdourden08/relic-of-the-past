/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { overworldTarget, roomTarget } from '../../crossings/resolve-target';
import { getAdjacentScreen } from '../../pathfinding/core/get-adjacent-screen';
import { getAdjacentRoom } from '../../pathfinding/flood-fill/get-adjacent-room';
import { WALK_STEP } from '../hand-play.constants';
import { doorFront } from './door-front';
import { borderRuns } from './border-runs';
import { EDGE_WAYS } from './exits.constants';
import type { BorderRun, ExitApproach, ExitPass, ExitSource, WayTest } from './exits.type';
import { isOuterDoor } from './is-outer-door';
import { handTarget } from './hand-target';
import { seamWays } from './seam-ways';
import { wayApproach } from './way-approach';

const isAtDoor = ({ side, from, to }: BorderRun, { doors }: ExitPass): boolean => doors.filter(isOuterDoor).some((door) => {
  const front = doorFront(door);
  return front.side === side.side && front.tile[front.axis] >= from - 1 && front.tile[front.axis] <= to + 1;
});

const tileOf = ({ side, lines, isSeam, from, to }: BorderRun): GridPos => {
  const lane = Math.floor((from + to) / 2);
  const line = isSeam ? lines[0] : lines[1];
  return side.axis === 'row' ? { row: line, col: lane } : { row: lane, col: line };
};

const runWay = ({ side, floor, from, to }: BorderRun, { base }: ExitPass): WayTest => ({ node, walk, edge }) => {
  const lane = side.axis === 'row' ? node.col - base.col : node.row - base.row;
  return walk === side.walk && node.floor === floor && EDGE_WAYS.includes(edge.kind) && lane >= from && lane <= to;
};

const frontsOf = ({ side, lines, from, to }: BorderRun): GridPos[] =>
  Array.from({ length: to - from + 1 }, (_unused, at) => from + at)
    .map((lane) => (side.axis === 'row' ? { row: lines[0], col: lane } : { row: lane, col: lines[0] }));

const seamApproach = (run: BorderRun, pass: ExitPass): ExitApproach | null => {
  const { ground } = pass;
  const approach = wayApproach({ ...ground, waysOut: seamWays(run, pass) }, () => true);
  if (!approach) return null;
  const { row, col, floor } = approach.stand;
  const step = WALK_STEP[run.side.walk];
  return { ...approach, stand: ground.routes.nodeAt(row - step.row, col - step.col, floor) ?? approach.stand };
};

const borderSource = (run: BorderRun, pass: ExitPass): ExitSource[] => {
  const { ground, indoors, screenIndex } = pass;
  const { side, isSeam, from, to } = run;
  const beyond = indoors ? getAdjacentRoom(screenIndex, side.side) : getAdjacentScreen(screenIndex, side.side);
  if (beyond === null) return [];
  const { target, label } = indoors ? roomTarget(beyond) : overworldTarget(beyond);
  return [{
    id: `edge:${side.side}:${from}-${to + 1}`,
    kind: 'edge',
    origin: indoors ? 'room-border' : 'ow-border',
    side: side.side,
    walk: side.walk,
    label,
    tile: tileOf(run),
    target: handTarget(target),
    sameRoom: false,
    fronts: frontsOf(run),
    approach: () => (isSeam ? seamApproach(run, pass) : wayApproach(ground, runWay(run, pass))),
  }];
};

const borderSources = (pass: ExitPass): ExitSource[] =>
  borderRuns(pass).filter((run) => !isAtDoor(run, pass)).flatMap((run) => borderSource(run, pass));

export { borderSources };
