/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import type { Pad } from './hand-play.type';
import { missText } from './miss-text';
import { moveToPoint } from './move-to-point';
import { offAreaText } from './off-area-text';
import { onScreen } from './on-screen';
import { passFade } from './pass-fade';
import { playLiveScreen } from './play-live-screen';
import type { WalkReport, WalkRequest } from './walk-to-live.type';
import { wayText } from './way-text';

const walkToLive = async (core: DevCore, pad: Pad, { point, floor, place }: WalkRequest): Promise<WalkReport> => {
  await passFade(core, pad);
  const live = playLiveScreen(core);
  if (!onScreen(live, point)) return { ok: false, error: offAreaText(live), areaOrigin: live.ground.origin };
  const moved = await moveToPoint({ core, pad, live, point, floor, place });
  return moved.method === 'missed'
    ? { ok: false, error: `${wayText(live, point, moved.walk.reason)}${missText(moved)}`, partial: moved.walk.reason === 'time-limit', target: point, ...moved }
    : { ok: true, arrived: moved.method === 'placed' || moved.walk.reason === 'arrived', target: point, ...moved };
};

export { walkToLive };
