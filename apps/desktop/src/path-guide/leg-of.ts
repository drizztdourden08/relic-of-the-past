/* @layer renderer-lib @kind logic */
import { legMarks, trickOf } from '@rotp/navigation';
import type { AtlasGraph, Possessions, Route, RouteLeg } from '@rotp/navigation';
import type { LogicTrickId } from '@rotp/randomizer';
import { DOOR_KINDS, DOOR_NEED, STEP_KINDS } from './path-guide.constants';
import type { PathEnd, PathLeg, PathSpot } from './path-guide.type';

const spotOf = (cell: number, span: number): PathSpot => ({
  floor: Math.floor(cell / (span * span)),
  row: Math.floor((cell % (span * span)) / span),
  column: cell % span,
});

const endOf = ({ exit }: RouteLeg): PathEnd => {
  if (exit === null) return 'check';
  return DOOR_KINDS.has(exit.kind) ? 'door' : 'jump';
};

const stepOf = ({ exit }: RouteLeg): PathLeg['step'] => STEP_KINDS.find((kind) => kind === exit?.kind) ?? null;

const isAtDoor = ({ exit }: RouteLeg): boolean => (exit?.way?.needs ?? []).flatMap((need) => need.split('+')).some((need) => need.startsWith(DOOR_NEED));

const beyondTrick = (graph: AtlasGraph, [leg, next]: Route['legs'], has: Possessions): readonly number[] =>
  (leg && next && trickOf(leg) !== null && next.place === leg.place ? next.cells.slice(0, legMarks(graph, next, has).free) : []);

const legOf = (graph: AtlasGraph, { legs }: Route, has: Possessions): PathLeg | null => {
  const [leg] = legs;
  const place = leg && graph.places.find(({ id }) => id === leg.place);
  if (!leg || !place) return null;
  return {
    cells: leg.cells.map((cell) => spotOf(cell, place.span)),
    ...legMarks(graph, leg, has),
    isGoalHidden: false,
    workAt: null,
    hasWork: false,
    lock: null,
    isRoomDoor: false,
    works: [],
    shut: null,
    trick: trickOf(leg) as LogicTrickId | null,
    landing: leg.exit?.landing ?? null,
    beyond: beyondTrick(graph, legs, has).map((cell) => spotOf(cell, place.span)),
    jumps: leg.jumps,
    end: endOf(leg),
    step: stepOf(leg),
    atDoor: isAtDoor(leg),
    walk: leg.exit?.way?.walk ?? null,
    screens: new Set(legs.map(({ place: id }) => id)).size - 1,
    isDark: place.isDarkRoom,
  };
};

export { legOf };
