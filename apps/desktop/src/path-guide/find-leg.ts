/* @layer renderer-lib @kind logic */
import { checkNodes, findRoute, legMarks, nearestNode } from '@rotp/navigation';
import type { AtlasGraph, Possessions, Route, RouteLeg } from '@rotp/navigation';
import { DOOR_KINDS } from './path-guide.constants';
import type { PathAtlas, PathEnd, PathLeg, PathOrder, PathReply, PathSpot, PathStand } from './path-guide.type';
import { ANY_PRICE } from './path-prices.constants';

const placeIdOf = ({ isIndoors, index }: Pick<PathStand, 'isIndoors' | 'index'>): string => `${isIndoors ? 'room' : 'overworld'}:${index}`;

const spotOf = (cell: number, span: number): PathSpot => ({
  floor: Math.floor(cell / (span * span)),
  row: Math.floor((cell % (span * span)) / span),
  column: cell % span,
});

const endOf = ({ exit }: RouteLeg): PathEnd => {
  if (exit === null) return 'check';
  return DOOR_KINDS.has(exit.kind) ? 'door' : 'jump';
};

const legOf = (graph: AtlasGraph, { legs }: Route, has: Possessions): PathLeg | null => {
  const [leg] = legs;
  const place = leg && graph.places.find(({ id }) => id === leg.place);
  if (!leg || !place) return null;
  return {
    cells: leg.cells.map((cell) => spotOf(cell, place.span)),
    ...legMarks(graph, leg, has),
    jumps: leg.jumps,
    end: endOf(leg),
    walk: leg.exit?.way?.walk ?? null,
    screens: new Set(legs.map(({ place: id }) => id)).size - 1,
    isDark: place.isDarkRoom,
  };
};

const findLeg = ({ graph, checks }: PathAtlas, { target, stand, cameFrom, has: held }: PathOrder): PathReply => {
  const record = checks[target];
  if (!record) return { kind: 'unknown' };
  const has: Possessions = { ...held, cameFrom: cameFrom === null ? null : placeIdOf({ isIndoors: false, index: cameFrom }) };
  const query = { from: nearestNode(graph, placeIdOf(stand), stand.spot, has), targets: checkNodes(graph, record) };
  const answer = findRoute(graph, { ...query, has });
  if (answer.kind === 'not-yet') {
    const isMoneyShort = has.rupees < ANY_PRICE && findRoute(graph, { ...query, has: { ...has, rupees: ANY_PRICE } }).kind === 'route';
    return { kind: isMoneyShort ? 'money' : 'not-yet' };
  }
  const leg = legOf(graph, answer.route, has);
  return leg ? { kind: 'leg', leg } : { kind: 'not-yet' };
};

export { findLeg };
