/* @layer renderer-components @kind logic */
import { isRaceLockedSetting } from '@rotp/features';
import { activeRace } from '@app/game/race/active-race';
import { tellRaceLock } from '@app/game/race/tell-race-lock';
import type { AppSettings } from '@app/settings.type';
import { cascadeSettingsPatch } from './cascade-settings-patch';

const transformSettingsPatch = (patch: Partial<AppSettings>, settings: AppSettings): Partial<AppSettings> => {
  const cascaded = cascadeSettingsPatch(patch, settings);
  const race = activeRace();
  if (race === undefined) return cascaded;
  if (Object.keys(patch).some((key) => isRaceLockedSetting(key, race))) tellRaceLock();
  return Object.fromEntries(Object.entries(cascaded).filter(([key]) => !isRaceLockedSetting(key, race)));
};

export { transformSettingsPatch };
