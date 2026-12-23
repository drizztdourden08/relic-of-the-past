/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { DevCore, Point } from '@rotp/game-core';
import { pathCorners, tilePath, tilePixel, worldTile } from '@rotp/navigation';
import type { LiveScreen, Pad, WalkOutcome } from './hand-play.type';
import { walkPoints } from './walk-points';

const walkToPoint = async (core: DevCore, pad: Pad, live: LiveScreen, point: Point): Promise<WalkOutcome> => {
  const { origin, reachable } = live.screen;
  const from = devTeleport.playState(core).world;
  const goal = worldTile(origin, point);
  const path = tilePath(reachable, worldTile(origin, from), goal);
  if (!path) return { reason: 'no-path', frames: 0, end: from };
  const last = path[path.length - 1];
  const exact = last && last.row === goal.row && last.col === goal.col ? [point] : [];
  return walkPoints(core, pad, [...pathCorners(path).map((tile) => tilePixel(origin, tile)), ...exact]);
};

export { walkToPoint };
