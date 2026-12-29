/* @layer shared-features @kind constants */
import type { SettingRaceGroup } from './race-settings.type';
import { SETTING_RACE_GROUPS } from './setting-race-groups.constants';

const ROW_GROUPS: Readonly<Record<string, SettingRaceGroup>> = { ...SETTING_RACE_GROUPS, hudLayout: 'hud' };

export { ROW_GROUPS };
