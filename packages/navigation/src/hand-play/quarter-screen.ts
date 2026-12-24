/* @layer bridge-wasm @kind logic */
import type { GridPos, ReachState } from '@rotp/game-core';
import type { TileReq } from '@rotp/game-data';
import { collectCrossings } from '../crossings';
import { getRoomDoors } from '../simulator/interactables';
import { usableCrossings } from '../usable-crossings';
import { clearLifted } from './clear-lifted';
import { doorExits } from './door-exits';
import { doorSet } from './door-set';
import { GRID } from './hand-play.constants';
import type { HandAreaQuery, HandScreen, QuarterFlood } from './hand-play.type';
import { hasPendingEvent } from './has-pending-event';
import { tilePixel } from './tile-pixel';
import { toHandExit } from './to-hand-exit';

const noReach = (): ReachState[][] => Array.from({ length: GRID }, () => new Array<ReachState>(GRID).fill(0));

const quarterScreen = (
  { screenIndex, origin, run }: QuarterFlood, distances: Uint16Array, items: TileReq[], query: HandAreaQuery,
): HandScreen => {
  const { indoors, standTests, outdoorsOf } = query;
  const outdoors = outdoorsOf(screenIndex);
  const reachable = run?.result.reachable ?? noReach();
  const scope = {
    isIndoors: indoors,
    roomIndex: indoors ? screenIndex : 0,
    owScreenIndex: indoors ? 0 : screenIndex,
    ...(run ? { flood: run.result, connections: run.connections } : {}),
    items,
  };
  const crossings = collectCrossings(scope);
  const usable = usableCrossings(crossings, { ...scope, connections: run?.connections ?? [] });
  const pass = {
    standTests: standTests.map((canStand) => (tile: GridPos) => canStand(tilePixel(origin, tile))),
    origin,
    reachable,
    distances,
    doors: indoors ? doorSet(getRoomDoors(screenIndex)) : [],
    usableIds: new Set([...usable.edges, ...usable.entrances].map((crossing) => crossing.id)),
    outdoors,
    isEventPending: outdoors !== null && hasPendingEvent(outdoors),
  };
  const listed = [...crossings.edges, ...crossings.entrances].map((crossing) => clearLifted(crossing, outdoors));
  return {
    indoors,
    screenIndex,
    origin,
    reachable,
    distances,
    exits: [...listed.map((crossing) => toHandExit(crossing, pass)), ...doorExits(listed, pass)],
  };
};

export { quarterScreen };
