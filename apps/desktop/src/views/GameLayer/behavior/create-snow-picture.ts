/* @layer renderer-components @kind logic */
import { armLightScene, askSnowWorker, createLiveSnow, createSeasonLands, createSnowFall, createSnowRenderer, helperCount, weatherNow } from '@rotp/game-core';
import { SNOW_USER } from './useSeasonSnow.constants';
import type { SnowPicture } from './useSeasonSnow.type';

const createSnowPicture = (canvas: HTMLCanvasElement, fallCanvas: HTMLCanvasElement | null): SnowPicture | null => {
  const fall = fallCanvas && createSnowFall(fallCanvas), renderer = fall && createSnowRenderer(canvas);
  if (!fall || !renderer) return null;
  return {
    renderer, fall,
    live: createLiveSnow(createSeasonLands(Array.from({ length: helperCount() + 1 }, askSnowWorker))),
    dispose: () => {
      armLightScene(SNOW_USER, 'off');
      weatherNow.setCold(0);
      renderer.dispose();
    },
  };
};

export { createSnowPicture };
