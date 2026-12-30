/* @layer renderer-components @kind logic */
import { readCoreColors, readCoreLight, viewOrigin, weatherNow } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { useDayClockStore } from '@app/stores/day-clock-store';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { armGround } from './arm-ground';
import { clockNow } from './clock-now';
import { keepPace } from './keep-pace';
import { FIRST_GROUND_ROW } from './useShadowCastingLoop.constants';
import type { GroundFrame } from './useHdGround.type';
import { wantsHdGround } from './wants-hd-ground';

const paintHdGround = ({ renderer, live, picture, pace, time }: GroundFrame): boolean => {
  const parts = wantsHdGround(), isStill = armGround(parts !== null, pace);
  if (!parts || isStill === null) {
    live.rest();
    return false;
  }
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo();
  if (!core || !colors || !viewport || core.mask.width !== picture.width || core.mask.height !== picture.height) return false;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const scene = live.follow({
    core, colors, parts, isStill, time, left: viewLeft, top: viewTop + FIRST_GROUND_ROW, weather: weatherNow.latest(),
    project: useLightStudioStore.getState().project, hour: useDayClockStore.getState().hour, dayMinutes: clockNow().dayMinutes,
  });
  const isDrawn = scene !== null && renderer.render(picture, scene);
  if (isDrawn) keepPace(pace, time);
  return isDrawn;
};

export { paintHdGround };
