/* @layer renderer-components @kind logic */
import { armLightScene, readCoreColors, readCoreLight, viewOrigin } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { FIRST_GROUND_ROW } from './useShadowCastingLoop.constants';
import { GROUND_USER } from './useHdGround.constants';
import type { GroundFrame } from './useHdGround.type';
import { wantsHdGround } from './wants-hd-ground';

const paintHdGround = ({ renderer, live, picture }: GroundFrame): boolean => {
  const isAsked = wantsHdGround();
  armLightScene(GROUND_USER, isAsked ? 'recordWithEntries' : 'off');
  if (!isAsked) {
    live.rest();
    return false;
  }
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo();
  if (!core || !colors || !viewport || core.mask.width !== picture.width || core.mask.height !== picture.height) return false;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const scene = live.follow({ core, colors, ahead: null, left: viewLeft, top: viewTop + FIRST_GROUND_ROW });
  return scene !== null && renderer.render(picture, scene);
};

export { paintHdGround };
