/* @layer renderer-components @kind logic */
import { armLightScene, createHoleRenderer, createLiveHoles } from '@rotp/game-core';
import { HOLES_USER } from './useFluidHoles.constants';
import type { HolePicture } from './useFluidHoles.type';

const createHolePicture = (canvas: HTMLCanvasElement): HolePicture | null => {
  const renderer = createHoleRenderer(canvas);
  if (!renderer) return null;
  return {
    renderer,
    live: createLiveHoles(),
    dispose: () => {
      armLightScene(HOLES_USER, 'off');
      renderer.dispose();
    },
  };
};

export { createHolePicture };
