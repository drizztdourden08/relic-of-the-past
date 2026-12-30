/* @layer renderer-components @kind logic */
import { armLightScene, readCoreColors, readCoreLight, viewOrigin } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { clockNow } from './clock-now';
import { seasonWanted } from './season-wanted';
import { FIRST_GROUND_ROW } from './useShadowCastingLoop.constants';
import { SEASON_USER } from './useSeasons.constants';
import type { SeasonFrame } from './useSeasons.type';

const paintSeason = ({ renderer, live, picture, time }: SeasonFrame): boolean => {
  const setting = seasonWanted(), { project } = useLightStudioStore.getState();
  armLightScene(SEASON_USER, setting === 'off' ? 'off' : 'recordWithEntries');
  if (setting === 'off' || !project) {
    live.rest();
    return false;
  }
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo();
  if (!core || !colors || !viewport || core.mask.width !== picture.width || core.mask.height !== picture.height) return false;
  const { viewLeft, viewTop } = viewOrigin(viewport), { dayMinutes } = clockNow();
  const scene = live.follow({ core, colors, project, setting, dayMinutes, time, left: viewLeft, top: viewTop + FIRST_GROUND_ROW });
  return scene !== null && renderer.render(picture, scene);
};

export { paintSeason };
