/* @layer renderer-components @kind logic */
import { armLightScene, createGroundRenderer, createLiveGround } from '@rotp/game-core';
import { GROUND_USER } from './useHdGround.constants';
import { FIRST_PATIENCE } from './useShadowCastingLoop.constants';
import type { GroundPicture } from './useHdGround.type';

const createGroundPicture = (canvas: HTMLCanvasElement): GroundPicture | null => {
  const renderer = createGroundRenderer(canvas);
  if (!renderer) return null;
  return {
    renderer,
    live: createLiveGround(),
    pace: { slowFrames: 0, frames: 0, lastTime: 0, step: 0, calmRounds: 0, patience: FIRST_PATIENCE, isTrying: false },
    dispose: () => {
      armLightScene(GROUND_USER, 'off');
      renderer.dispose();
    },
  };
};

export { createGroundPicture };
