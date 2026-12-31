/* @layer renderer-components @kind logic */
import { armLightScene, askSeasonWorker, createLiveSeason, createSeasonLands, createSeasonRenderer, helperCount } from '@rotp/game-core';
import { SEASON_USER } from './useSeasons.constants';
import type { SeasonPicture } from './useSeasons.type';

const createSeasonPicture = (canvas: HTMLCanvasElement): SeasonPicture | null => {
  const renderer = createSeasonRenderer(canvas);
  if (!renderer) return null;
  return {
    renderer,
    live: createLiveSeason(createSeasonLands(Array.from({ length: helperCount() + 1 }, askSeasonWorker))),
    dispose: () => {
      armLightScene(SEASON_USER, 'off');
      renderer.dispose();
    },
  };
};

export { createSeasonPicture };
