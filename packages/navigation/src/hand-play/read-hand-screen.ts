/* @layer bridge-wasm @kind logic */
import { overworldScreenOf } from '@rotp/game-core';
import type { GridPos } from '@rotp/game-core';
import { collectCrossings } from '../crossings';
import { screenOriginFor } from '../flood/world-origin';
import { stepDistances } from '../simulator/exit-order';
import { floodRoomRun } from '../simulator/flood-room';
import { floodOneOverworld } from '../simulator/flood-screen';
import { getRoomDoors } from '../simulator/interactables';
import { usableCrossings } from '../usable-crossings';
import { clearLifted } from './clear-lifted';
import { doorExits } from './door-exits';
import { doorSet } from './door-set';
import { handFloodItems } from './hand-flood-items';
import type { HandScreen, HandScreenQuery } from './hand-play.type';
import { hasPendingEvent } from './has-pending-event';
import { tilePixel } from './tile-pixel';
import { toHandExit } from './to-hand-exit';
import { worldTile } from './world-tile';

const readHandScreen = ({ indoors, index, world, standTests, outdoors }: HandScreenQuery): HandScreen | null => {
  const screenIndex = indoors ? index : overworldScreenOf(world, index);
  const origin = screenOriginFor({ isIndoors: indoors, linkX: world.x, linkY: world.y, screenIndex });
  const start = worldTile(origin, world);
  const items = handFloodItems();
  const run = indoors ? floodRoomRun(screenIndex, items, start) : floodOneOverworld(screenIndex, items, start);
  if (!run) return null;
  const { reachable, startPos, ledges } = run.result;
  const scope = {
    isIndoors: indoors,
    roomIndex: indoors ? screenIndex : 0,
    owScreenIndex: indoors ? 0 : screenIndex,
    flood: run.result,
    connections: run.connections,
    items,
  };
  const crossings = collectCrossings(scope);
  const usable = usableCrossings(crossings, scope);
  const pass = {
    standTests: standTests.map((canStand) => (tile: GridPos) => canStand(tilePixel(origin, tile))),
    origin,
    reachable,
    distances: stepDistances(reachable, startPos, ledges),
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
    start,
    reachable,
    distances: pass.distances,
    exits: [...listed.map((crossing) => toHandExit(crossing, pass)), ...doorExits(listed, pass)],
  };
};

export { readHandScreen };
