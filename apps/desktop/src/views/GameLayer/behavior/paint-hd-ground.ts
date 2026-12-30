/* @layer renderer-components @kind logic */
import { readCoreColors, readCoreLight, viewOrigin, weatherNow } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { armGround } from './arm-ground';
import { keepPace } from './keep-pace';
import { FIRST_GROUND_ROW } from './useShadowCastingLoop.constants';
import type { GroundFrame } from './useHdGround.type';
import { wantsHdGround } from './wants-hd-ground';

const paintHdGround = ({ renderer, live, picture, pace, time }: GroundFrame): boolean => {
  const isStill = armGround(wantsHdGround(), pace);
  if (isStill === null) {
    live.rest();
    return false;
  }
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo();
  if (!core || !colors || !viewport || core.mask.width !== picture.width || core.mask.height !== picture.height) return false;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const scene = live.follow({ core, colors, left: viewLeft, top: viewTop + FIRST_GROUND_ROW, weather: weatherNow.latest(), isStill, time });
  const isDrawn = scene !== null && renderer.render(picture, scene);
  if (isDrawn) keepPace(pace, time);
  return isDrawn;
};

export { paintHdGround };
