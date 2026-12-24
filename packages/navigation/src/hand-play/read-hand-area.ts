/* @layer bridge-wasm @kind logic */
import { screenOriginFor } from '../flood/world-origin';
import { stepDistances } from '../simulator/exit-order';
import { floodRoomRun } from '../simulator/flood-room';
import { areaGround } from './area-ground';
import { areaQuarters } from './area-quarters';
import { areaSteps } from './area-steps';
import { floodQuarters } from './flood-quarters';
import { handFloodItems } from './hand-flood-items';
import type { HandArea, HandAreaQuery, SpotTest } from './hand-play.type';
import { quarterScreen } from './quarter-screen';
import { quarterSteps } from './quarter-steps';
import { tilePixel } from './tile-pixel';
import { worldTile } from './world-tile';

const readHandArea = (query: HandAreaQuery): HandArea | null => {
  const { indoors, world, standTests } = query;
  const { own, others } = areaQuarters(query);
  const origin = screenOriginFor({ isIndoors: indoors, linkX: world.x, linkY: world.y, screenIndex: own });
  const start = worldTile(origin, world);
  const items = handFloodItems();
  const canStand: SpotTest = (at) => standTests.some((test) => test(at));
  const floods = indoors
    ? [{ screenIndex: own, origin, run: floodRoomRun(own, items, start) }]
    : floodQuarters({ own, others, start, items, canStand });
  const home = floods[0]?.run?.result;
  if (!home) return null;
  const ground = areaGround(floods);
  const isSplit = others.length > 0;
  const steps = isSplit
    ? areaSteps(ground, canStand, worldTile(ground.origin, tilePixel(origin, home.startPos), ground.span))
    : stepDistances(home.reachable, home.startPos, home.ledges);
  return {
    start,
    ground,
    screens: floods.map((flood) =>
      quarterScreen(flood, isSplit ? quarterSteps(flood, ground, steps) : steps, items, query)),
  };
};

export { readHandArea };
