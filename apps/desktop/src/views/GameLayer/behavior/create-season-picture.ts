/* @layer renderer-components @kind logic */
import { armLightScene, createLiveSeason, createSeasonLands, createSeasonRenderer } from '@rotp/game-core';
import { askSeasonWorker } from '@app/game/season-lands';
import { SEASON_USER } from './useSeasons.constants';
import type { SeasonPicture } from './useSeasons.type';

const createSeasonPicture = (canvas: HTMLCanvasElement): SeasonPicture | null => {
  const renderer = createSeasonRenderer(canvas);
  if (!renderer) return null;
  return {
    renderer,
    live: createLiveSeason(createSeasonLands(askSeasonWorker())),
    dispose: () => {
      armLightScene(SEASON_USER, 'off');
      renderer.dispose();
    },
  };
};

export { createSeasonPicture };
