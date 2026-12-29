/* @layer shared-features @kind logic */
import { canonicalJson } from '@rotp/run-record';
import { lockedSettingsOf } from './locked-settings-of';
import type { RaceSettingRules } from './race-settings.type';

const changedRaceKeys = (stored: Readonly<Record<string, unknown>>, rules: RaceSettingRules): string[] =>
  Object.entries(lockedSettingsOf(rules))
    .filter(([key, value]) => key in stored && canonicalJson(stored[key]) !== canonicalJson(value))
    .map(([key]) => key);

export { changedRaceKeys };
