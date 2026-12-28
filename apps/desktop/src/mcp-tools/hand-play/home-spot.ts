/* @layer renderer-app @kind logic */
import type { DevCore, Point } from '@rotp/game-core';
import { nearNode } from '@rotp/navigation';
import type { LiveScreen } from './hand-play.type';
import { groundNow } from './walk/ground-now';

const homeSpot = (core: DevCore, live: LiveScreen, world: Point): Point | null => {
  if (live.probe.refusalAt(world) === null) return world;
  const ground = groundNow(core, live);
  return ground ? nearNode(ground, world)?.node.at ?? null : null;
};

export { homeSpot };
