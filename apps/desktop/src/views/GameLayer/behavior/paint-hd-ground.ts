/* @layer renderer-components @kind logic */
import { armLightScene, readCoreColors, readCoreLight, viewOrigin, weatherNow } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { isGroundStill } from './is-ground-still';
import { keepPace } from './keep-pace';
import { FIRST_GROUND_ROW } from './useShadowCastingLoop.constants';
import { GROUND_USER } from './useHdGround.constants';
import type { GroundFrame } from './useHdGround.type';
import { wantsHdGround } from './wants-hd-ground';

const paintHdGround = ({ renderer, live, picture, pace, time }: GroundFrame): boolean => {
  const isAsked = wantsHdGround(), isStill = isGroundStill(pace), record = isStill ? 'recordWithEntries' : 'recordBlades';
  armLightScene(GROUND_USER, isAsked ? record : 'off');
  if (!isAsked) {
    live.rest();
    return false;
  }
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo();
  if (!core || !colors || !viewport || core.mask.width !== picture.width || core.mask.height !== picture.height) return false;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const scene = live.follow({ core, colors, ahead: null, weather: weatherNow.latest(), isStill, left: viewLeft, top: viewTop + FIRST_GROUND_ROW, time });
  const isDrawn = scene !== null && renderer.render(picture, scene);
  if (isDrawn) keepPace(pace, time);
  return isDrawn;
};

export { paintHdGround };
