/* @layer renderer-components @kind logic */
import { armLightScene, readCoreColors, readCoreLight, viewOrigin } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { asksGround } from './asks-ground';
import { FIRST_GROUND_ROW } from './useShadowCastingLoop.constants';
import { GROUND_USER } from './useHdGround.constants';
import type { GroundFrame } from './useHdGround.type';

const paintHdGround = ({ renderer, live, picture }: GroundFrame): boolean => {
  const isAsked = asksGround(live);
  armLightScene(GROUND_USER, isAsked ? 'recordWithEntries' : 'off');
  if (!isAsked) return false;
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo();
  if (!core || !colors || !viewport || picture.width === 0 || picture.height === 0) return false;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const scene = live.follow({ core, colors, left: viewLeft, top: viewTop + FIRST_GROUND_ROW });
  return scene !== null && renderer.render(picture, scene);
};

export { paintHdGround };
