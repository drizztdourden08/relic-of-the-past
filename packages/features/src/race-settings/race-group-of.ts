/* @layer shared-features @kind logic */
import { FEATURES_BY_ID } from '../feature-registry/feature-registry.constants';
import { ROW_GROUPS } from './race-group-of.constants';
import type { SettingRaceGroup } from './race-settings.type';

const raceGroupOf = (key: string): SettingRaceGroup => {
  const known = ROW_GROUPS[key.split('.')[0] ?? key];
  if (known !== undefined) return known;
  return key in FEATURES_BY_ID ? 'gameplay' : 'own';
};

export { raceGroupOf };
