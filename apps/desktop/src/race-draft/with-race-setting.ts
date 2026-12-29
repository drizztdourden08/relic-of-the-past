/* @layer renderer-lib @kind logic */
import { CLASSIC_SETTINGS } from '@rotp/features';
import { cascadeSettingsPatch } from '@app/settings-effects/cascade-settings-patch';
import type { AppSettings } from '@app/settings.type';
import type { RaceRules } from './race-draft.type';

const withRaceSetting = (shown: AppSettings, patch: Partial<AppSettings>): RaceRules['settings'] => {
  const next: Record<string, unknown> = { ...shown, ...cascadeSettingsPatch(patch, shown) };
  return Object.fromEntries(Object.keys(CLASSIC_SETTINGS).map((key) => [key, next[key]]));
};

export { withRaceSetting };
