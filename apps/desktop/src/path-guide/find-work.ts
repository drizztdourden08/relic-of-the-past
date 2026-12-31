/* @layer renderer-lib @kind logic */
import { findRoute, isRoomDoor, lackOf, legWork, lockOf } from '@rotp/navigation';
import type { AtlasGraph, LegWork, RouteLock, RouteQuery } from '@rotp/navigation';
import { legOf } from './leg-of';
import type { PathLeg, PathReply } from './path-guide.type';
import { ANY_PRICE } from './path-prices.constants';

const withWork = (leg: PathLeg, work: LegWork | undefined, lock: RouteLock | null): PathLeg => {
  const works = (work?.steps ?? []).map(({ at, needs }) => ({ at, isRoomDoor: needs.some(isRoomDoor) }));
  const [first] = works;
  const free = Math.min(leg.free, first?.at ?? leg.free);
  return { ...leg, works, workAt: first?.at ?? null, isRoomDoor: first?.isRoomDoor ?? false, lock, hasWork: true, free };
};

const findWork = (graph: AtlasGraph, { has, ...query }: RouteQuery, seenRooms: readonly number[]): PathReply => {
  const answer = findRoute(graph, { ...query, has: { ...has, rupees: Math.max(has.rupees, ANY_PRICE), deeds: true } });
  if (answer.kind === 'not-yet') return { kind: 'not-yet' };
  const works = answer.route.legs.map((leg) => legWork(graph, leg, has));
  const needs = works.flatMap((work) => work.needs);
  const [lack, lock] = [lackOf(needs), lockOf(needs, has)];
  if (lack === 'money' || lack === 'not-yet') return { kind: lack };
  if (lack === 'key' && (lock === null || !seenRooms.includes(lock.room))) return { kind: lack };
  const leg = legOf(graph, answer.route, has);
  return leg ? { kind: 'leg', leg: withWork(leg, works[0], lock) } : { kind: 'not-yet' };
};

export { findWork };
