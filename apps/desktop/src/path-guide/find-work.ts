/* @layer renderer-lib @kind logic */
import { findRoute, lackOf, legWork } from '@rotp/navigation';
import type { AtlasGraph, RouteQuery } from '@rotp/navigation';
import { legOf } from './leg-of';
import type { PathReply } from './path-guide.type';
import { ANY_PRICE } from './path-prices.constants';

const findWork = (graph: AtlasGraph, { has, ...query }: RouteQuery): PathReply => {
  const answer = findRoute(graph, { ...query, has: { ...has, rupees: Math.max(has.rupees, ANY_PRICE), deeds: true } });
  if (answer.kind === 'not-yet') return { kind: 'not-yet' };
  const works = answer.route.legs.map((leg) => legWork(graph, leg, has));
  const lack = lackOf(works.flatMap(({ needs }) => needs));
  const leg = legOf(graph, answer.route, has);
  if (lack !== 'work') return { kind: lack };
  const workAt = works[0]?.at ?? null;
  return leg ? { kind: 'leg', leg: { ...leg, workAt, hasWork: true, free: Math.min(leg.free, workAt ?? leg.free) } } : { kind: 'not-yet' };
};

export { findWork };
