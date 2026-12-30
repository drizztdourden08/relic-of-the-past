/* @layer renderer-components @kind logic */
import { armLightScene, createLiveSnow, createSeasonLands, createSnowFall, createSnowRenderer, weatherNow } from '@rotp/game-core';
import { askSnowWorker } from '@app/game/snow-lands';
import { SNOW_USER } from './useSeasonSnow.constants';
import type { SnowPicture } from './useSeasonSnow.type';

const createSnowPicture = (canvas: HTMLCanvasElement, fallCanvas: HTMLCanvasElement | null): SnowPicture | null => {
  const fall = fallCanvas && createSnowFall(fallCanvas), renderer = fall && createSnowRenderer(canvas);
  if (!fall || !renderer) return null;
  return {
    renderer, fall,
    live: createLiveSnow(createSeasonLands(askSnowWorker())),
    dispose: () => {
      armLightScene(SNOW_USER, 'off');
      weatherNow.setCold(0);
      renderer.dispose();
    },
  };
};

export { createSnowPicture };
