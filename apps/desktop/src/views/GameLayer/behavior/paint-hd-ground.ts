/* @layer renderer-components @kind logic */
import { readCoreColors, readCoreLight, viewOrigin } from '@rotp/game-core';
import type { GroundScene } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { useDayClockStore } from '@app/stores/day-clock-store';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { armGround } from './arm-ground';
import { asksGround } from './asks-ground';
import { followGround } from './follow-ground';
import { keepPace } from './keep-pace';
import { FIRST_GROUND_ROW } from './useShadowCastingLoop.constants';
import type { GroundFrame } from './useHdGround.type';

const paintHdGround = ({ renderer, live, picture, pace, time }: GroundFrame): GroundScene | null => {
  const wish = asksGround(live), isStill = armGround(wish, pace, live.isLeftAlone());
  if (!wish || isStill === null) return null;
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo();
  if (!core || !colors || !viewport || picture.width === 0 || picture.height === 0) return null;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const scene = followGround({ renderer, live }, {
    core, colors, parts: wish.parts, hasShades: wish.hasShades, hasTraps: wish.hasTraps, isStill, time, left: viewLeft, top: viewTop + FIRST_GROUND_ROW,
    project: useLightStudioStore.getState().project, hour: useDayClockStore.getState().hour,
  });
  if (!scene || !renderer.render(picture, scene)) return null;
  keepPace(pace, time);
  return scene;
};

export { paintHdGround };
