/* @layer renderer-lib @kind logic */
import { findRoute, nearestNode } from '@rotp/navigation';
import type { Possessions } from '@rotp/navigation';
import { checkTargets } from './check-targets';
import { findWork } from './find-work';
import { legOf } from './leg-of';
import type { PathAtlas, PathOrder, PathReply, PathStand } from './path-guide.type';

const placeIdOf = ({ isIndoors, index }: Pick<PathStand, 'isIndoors' | 'index'>): string => `${isIndoors ? 'room' : 'overworld'}:${index}`;

const findLeg = ({ graph, checks }: PathAtlas, { target, stand, cameFrom, seenRooms, spots, has: held }: PathOrder): PathReply => {
  const record = checks[target];
  if (!record) return { kind: 'unknown' };
  const has: Possessions = { ...held, cameFrom: cameFrom === null ? null : placeIdOf({ isIndoors: false, index: cameFrom }) };
  const here = placeIdOf(stand);
  const query = { from: nearestNode(graph, here, stand.spot, has), targets: checkTargets(graph, { record, spot: spots[target], here, has }), has };
  const answer = findRoute(graph, query);
  if (answer.kind === 'not-yet') return findWork(graph, query, seenRooms);
  const leg = legOf(graph, answer.route, has);
  return leg ? { kind: 'leg', leg } : { kind: 'not-yet' };
};

export { findLeg };
