/* @layer renderer-components @kind logic */
import { armLightScene, readCoreColors, readCoreLight, seasonNow, viewOrigin } from '@rotp/game-core';
import type { SeasonScene } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { useDayClockStore } from '@app/stores/day-clock-store';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { askedSeason } from './asked-season';
import { clockNow } from './clock-now';
import { drawnPart } from './drawn-part';
import { FIRST_GROUND_ROW } from './useShadowCastingLoop.constants';
import { SEASON_USER } from './useSeasons.constants';
import type { SeasonFrame } from './useSeasons.type';

const drawSeason = ({ renderer, live, picture, time }: SeasonFrame): SeasonScene | null => {
  const wanted = askedSeason(live), { project } = useLightStudioStore.getState();
  armLightScene(SEASON_USER, wanted.setting === 'off' ? 'off' : 'recordWithEntries');
  if (wanted.setting === 'off' || !project) return null;
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo();
  if (!core || !colors || !viewport) return null;
  const { viewLeft, viewTop } = viewOrigin(viewport), { dayMinutes } = clockNow(), litHour = useDayClockStore.getState().hour;
  const scene = live.follow({ ...wanted, core, colors, project, litHour, dayMinutes, time, left: viewLeft, top: viewTop + FIRST_GROUND_ROW });
  return scene && renderer.render(picture, scene, drawnPart(viewport, core.mask)) ? scene : null;
};

const paintSeason = (frame: SeasonFrame): boolean => {
  const scene = drawSeason(frame);
  seasonNow.tell({ autumn: scene?.shares.autumn ?? 0, spring: scene?.shares.spring ?? 0, isDark: scene?.isDark ?? false });
  return scene !== null;
};

export { paintSeason };
