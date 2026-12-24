/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { ENDING_STOPS } from './collect-drops.constants';
import type { CollectedDrop } from './collect-drops.type';
import { SETTLE_FRAMES } from './hand-play.constants';
import type { LiveScreen, Pad } from './hand-play.type';
import { liveDrops } from './live-drops';
import type { GroundDrop } from './live-drops.type';
import { moveToPoint } from './move-to-point';

const isStillThere = (core: DevCore, drop: GroundDrop): boolean =>
  liveDrops(core).some((left) => left.slot === drop.slot && left.kind === drop.kind);

const collectDrops = async (core: DevCore, pad: Pad, live: LiveScreen, place: boolean): Promise<CollectedDrop[]> => {
  const collected: CollectedDrop[] = [];
  for (const drop of liveDrops(core)) {
    if (pad.isOutOfTime()) break;
    if (!isStillThere(core, drop)) continue;
    const moved = await moveToPoint({ core, pad, live, point: drop.standAt, place });
    await pad.hold(0, SETTLE_FRAMES);
    collected.push({ ...drop, picked: !isStillThere(core, drop), method: moved.method, stop: moved.walk.reason });
    if (ENDING_STOPS.includes(moved.walk.reason)) break;
  }
  return collected;
};

export { collectDrops };
