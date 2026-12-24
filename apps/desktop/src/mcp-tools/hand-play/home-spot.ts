/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import { standNear } from '@rotp/navigation';
import type { LiveScreen } from './hand-play.type';
import { walkField } from './walk-field';

const homeSpot = (live: LiveScreen, world: Point): Point | null =>
  (live.probe.firm(world) ? world : standNear(walkField(live, world), live.ground, world)?.position ?? null);

export { homeSpot };
