/* @layer renderer-components @kind logic */
import { readCoreColors, readCoreLight, viewOrigin, weatherNow } from '@rotp/game-core';
import type { GroundScene } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { useDayClockStore } from '@app/stores/day-clock-store';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { armGround } from './arm-ground';
import { clockNow } from './clock-now';
import { keepPace } from './keep-pace';
import { FIRST_GROUND_ROW } from './useShadowCastingLoop.constants';
import type { GroundFrame } from './useHdGround.type';
import { wantsHdGround } from './wants-hd-ground';

const paintHdGround = ({ renderer, live, picture, pace, time }: GroundFrame): GroundScene | null => {
  const parts = wantsHdGround(), isStill = armGround(parts !== null, pace);
  if (!parts || isStill === null) {
    live.rest();
    return null;
  }
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo();
  if (!core || !colors || !viewport || picture.width === 0 || picture.height === 0) return null;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const scene = live.follow({
    core, colors, parts, isStill, time, left: viewLeft, top: viewTop + FIRST_GROUND_ROW, weather: weatherNow.latest(),
    project: useLightStudioStore.getState().project, hour: useDayClockStore.getState().hour, dayMinutes: clockNow().dayMinutes,
  });
  if (!scene || !renderer.render(picture, scene)) return null;
  keepPace(pace, time);
  return scene;
};

export { paintHdGround };
