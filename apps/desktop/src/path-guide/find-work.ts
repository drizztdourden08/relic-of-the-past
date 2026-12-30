/* @layer renderer-lib @kind logic */
import { findRoute, lackOf, legWork, lockOf } from '@rotp/navigation';
import type { AtlasGraph, RouteLock, RouteQuery } from '@rotp/navigation';
import { legOf } from './leg-of';
import type { PathLeg, PathReply } from './path-guide.type';
import { ANY_PRICE } from './path-prices.constants';

const withWork = (leg: PathLeg, workAt: number | null, lock: RouteLock | null): PathLeg => ({
  ...leg, workAt, lock, hasWork: true, free: Math.min(leg.free, workAt ?? leg.free),
});

const findWork = (graph: AtlasGraph, { has, ...query }: RouteQuery, seenRooms: readonly number[]): PathReply => {
  const answer = findRoute(graph, { ...query, has: { ...has, rupees: Math.max(has.rupees, ANY_PRICE), deeds: true } });
  if (answer.kind === 'not-yet') return { kind: 'not-yet' };
  const works = answer.route.legs.map((leg) => legWork(graph, leg, has));
  const needs = works.flatMap((work) => work.needs);
  const [lack, lock] = [lackOf(needs), lockOf(needs, has)];
  if (lack === 'money' || lack === 'not-yet') return { kind: lack };
  if (lack === 'key' && (lock === null || !seenRooms.includes(lock.room))) return { kind: lack };
  const leg = legOf(graph, answer.route, has);
  return leg ? { kind: 'leg', leg: withWork(leg, works[0]?.at ?? null, lock) } : { kind: 'not-yet' };
};

export { findWork };
