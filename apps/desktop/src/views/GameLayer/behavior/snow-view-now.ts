/* @layer renderer-components @kind logic */
import { readCoreColors, readCoreLight, viewOrigin, weatherNow } from '@rotp/game-core';
import type { SeasonSetting, SnowView } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { useDayClockStore } from '@app/stores/day-clock-store';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { NOON } from './useSeasonSnow.constants';
import type { SnowFrame } from './useSeasonSnow.type';
import { FIRST_GROUND_ROW } from './useShadowCastingLoop.constants';

const snowViewNow = (setting: SeasonSetting, { picture, isLit, time }: SnowFrame): SnowView | null => {
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo(), { project } = useLightStudioStore.getState();
  if (!core || !colors || !viewport || !project || core.mask.width !== picture.width || core.mask.height !== picture.height) return null;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  return {
    core, colors, project, setting, isLit, time, hour: useDayClockStore.getState().hour ?? NOON, shower: weatherNow.latest().snow, left: viewLeft, top: viewTop + FIRST_GROUND_ROW,
  };
};

export { snowViewNow };
