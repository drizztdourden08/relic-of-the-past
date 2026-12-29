/* @layer shared-features @kind logic */
import type { RaceGroup } from '@rotp/run-record';
import { raceGroupOf } from './race-group-of';
import type { RaceSettingRules } from './race-settings.type';
import { ruleSettingsOf } from './rule-settings-of';

const isRaceLockedSetting = (key: string, rules: RaceSettingRules): boolean => {
  const group = raceGroupOf(key);
  if (group === 'own') return false;
  if (group === 'off') return true;
  if (group === 'rules') return key in ruleSettingsOf(rules);
  return !rules.ownGroups.includes(group satisfies RaceGroup);
};

export { isRaceLockedSetting };
