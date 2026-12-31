/* @layer renderer-components @kind logic */
import { armLightScene, createLiveScene, createShadowRenderer, landBuilder } from '@rotp/game-core';
import { createFireWatch } from './create-fire-watch';
import { createSwordWatch } from './create-sword-watch';
import { tellDayClock } from './tell-day-clock';
import type { LitPicture } from './useShadowCastingLoop.type';

const createLitPicture = (canvas: HTMLCanvasElement): LitPicture | null => {
  const renderer = createShadowRenderer(canvas);
  if (!renderer) return null;
  const sword = createSwordWatch(), fire = createFireWatch();
  return {
    renderer,
    sword,
    fire,
    live: createLiveScene(renderer, landBuilder),
    dispose: () => {
      armLightScene('picture', 'off');
      sword.rest();
      fire.rest();
      tellDayClock(false);
      renderer.dispose();
    },
  };
};

export { createLitPicture };
