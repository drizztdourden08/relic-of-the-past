/* @layer renderer-components @kind logic */
import { armLightScene, createLiveScene, createShadowRenderer } from '@rotp/game-core';
import type { LitPicture } from './useShadowCastingLoop.type';

const createLitPicture = (canvas: HTMLCanvasElement): LitPicture | null => {
  const renderer = createShadowRenderer(canvas);
  if (!renderer) return null;
  return {
    renderer,
    live: createLiveScene(renderer),
    dispose: () => {
      armLightScene('picture', 'off');
      renderer.dispose();
    },
  };
};

export { createLitPicture };
