/* @layer renderer-components @kind logic */
import { armLightScene, createLiveScene, createShadowRenderer, landBuilder } from '@rotp/game-core';
import { tellDayClock } from './tell-day-clock';
import type { LitPicture } from './useShadowCastingLoop.type';

const createLitPicture = (canvas: HTMLCanvasElement): LitPicture | null => {
  const renderer = createShadowRenderer(canvas);
  if (!renderer) return null;
  return {
    renderer,
    live: createLiveScene(renderer, landBuilder),
    dispose: () => {
      armLightScene('picture', 'off');
      tellDayClock(false);
      renderer.dispose();
    },
  };
};

export { createLitPicture };
