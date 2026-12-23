/* @layer bridge-wasm @kind logic */
import { collectCrossings } from '../crossings';
import { screenOriginFor } from '../flood/world-origin';
import { stepDistances } from '../simulator/exit-order';
import { floodRoomRun } from '../simulator/flood-room';
import { floodOneOverworld } from '../simulator/flood-screen';
import { getRoomDoors } from '../simulator/interactables';
import { usableCrossings } from '../usable-crossings';
import { handFloodItems } from './hand-flood-items';
import { SCREEN_MASK, SCREEN_ROW_SHIFT, SCREEN_SHIFT } from './hand-play.constants';
import type { HandScreen, HandScreenQuery, WorldPoint } from './hand-play.type';
import { toHandExit } from './to-hand-exit';
import { worldTile } from './world-tile';

const overworldScreenOf = ({ x, y }: WorldPoint): number =>
  (((y >> SCREEN_SHIFT) & SCREEN_MASK) << SCREEN_ROW_SHIFT) | ((x >> SCREEN_SHIFT) & SCREEN_MASK);

const readHandScreen = ({ indoors, index, world }: HandScreenQuery): HandScreen | null => {
  const screenIndex = indoors ? index : overworldScreenOf(world);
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
    origin,
    reachable,
    distances: stepDistances(reachable, startPos, ledges),
    doors: indoors ? getRoomDoors(screenIndex) : [],
    usableIds: new Set([...usable.edges, ...usable.entrances].map((crossing) => crossing.id)),
  };
  return {
    indoors,
    screenIndex,
    origin,
    start,
    reachable,
    distances: pass.distances,
    exits: [...crossings.edges, ...crossings.entrances].map((crossing) => toHandExit(crossing, pass)),
  };
};

export { overworldScreenOf, readHandScreen };
