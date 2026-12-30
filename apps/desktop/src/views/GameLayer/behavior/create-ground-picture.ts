/* @layer renderer-components @kind logic */
import { armLightScene, createGroundRenderer, createLiveGround } from '@rotp/game-core';
import { GROUND_USER } from './useHdGround.constants';
import type { GroundPicture } from './useHdGround.type';

const createGroundPicture = (canvas: HTMLCanvasElement): GroundPicture | null => {
  const renderer = createGroundRenderer(canvas);
  if (!renderer) return null;
  return {
    renderer,
    live: createLiveGround(),
    dispose: () => {
      armLightScene(GROUND_USER, 'off');
      renderer.dispose();
    },
  };
};

export { createGroundPicture };
