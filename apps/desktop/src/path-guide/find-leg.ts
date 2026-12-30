/* @layer renderer-lib @kind logic */
import { checkNodes, findRoute, nearestNode } from '@rotp/navigation';
import type { Possessions } from '@rotp/navigation';
import { findWork } from './find-work';
import { legOf } from './leg-of';
import type { PathAtlas, PathOrder, PathReply, PathStand } from './path-guide.type';

const placeIdOf = ({ isIndoors, index }: Pick<PathStand, 'isIndoors' | 'index'>): string => `${isIndoors ? 'room' : 'overworld'}:${index}`;

const findLeg = ({ graph, checks }: PathAtlas, { target, cells, stand, cameFrom, seenRooms, has: held }: PathOrder): PathReply => {
  const record = checks[target];
  if (!record) return { kind: 'unknown' };
  const has: Possessions = { ...held, cameFrom: cameFrom === null ? null : placeIdOf({ isIndoors: false, index: cameFrom }) };
  const beside = checkNodes(graph, { ...record, cells: cells.length > 0 ? cells : record.cells });
  const query = { from: nearestNode(graph, placeIdOf(stand), stand.spot, has), targets: beside.length > 0 ? beside : checkNodes(graph, record), has };
  const answer = findRoute(graph, query);
  if (answer.kind === 'not-yet') return findWork(graph, query, seenRooms);
  const leg = legOf(graph, answer.route, has);
  return leg ? { kind: 'leg', leg } : { kind: 'not-yet' };
};

export { findLeg };
