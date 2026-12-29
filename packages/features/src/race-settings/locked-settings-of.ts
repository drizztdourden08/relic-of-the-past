/* @layer shared-features @kind logic */
import type { RaceGroup } from '@rotp/run-record';
import type { GameSettings } from '../settings/settings.type';
import { RACE_OFF_SETTINGS } from './classic-rules.constants';
import { CLASSIC_SETTINGS } from './classic-settings.constants';
import { raceGroupOf } from './race-group-of';
import type { RaceSettingRules } from './race-settings.type';
import { ruleSettingsOf } from './rule-settings-of';

const hostSettingsOf = ({ settings, ownGroups }: RaceSettingRules): Partial<GameSettings> => {
  const own = new Set<string>(ownGroups);
  const chosen = Object.entries(CLASSIC_SETTINGS)
    .filter(([key]) => !own.has(raceGroupOf(key) as RaceGroup))
    .map(([key, classic]) => [key, settings[key] ?? classic]);
  return Object.fromEntries(chosen) as Partial<GameSettings>;
};

const lockedSettingsOf = (rules: RaceSettingRules): Partial<GameSettings> => ({
  ...hostSettingsOf(rules),
  ...ruleSettingsOf(rules),
  ...RACE_OFF_SETTINGS,
});

export { lockedSettingsOf };
