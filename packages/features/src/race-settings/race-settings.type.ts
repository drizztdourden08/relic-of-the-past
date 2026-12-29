/* @layer shared-features @kind types */
import type { RaceGroup, RaceSetup } from '@rotp/run-record';
import type { GameSettings } from '../settings/settings.type';
import type { SETTING_RACE_GROUPS } from './setting-race-groups.constants';

type SettingRaceGroup = RaceGroup | 'rules' | 'own' | 'off';

type GroupTable = typeof SETTING_RACE_GROUPS;

type KeysOfGroup<G extends SettingRaceGroup> = { [K in keyof GroupTable]: GroupTable[K] extends G ? K : never }[keyof GroupTable];

type RaceSettings = Required<Pick<GameSettings, KeysOfGroup<RaceGroup>>>;

type RaceOffSettings = Pick<GameSettings, KeysOfGroup<'off'>>;

type RaceSettingRules = Pick<RaceSetup, 'settings' | 'ownGroups' | 'allow' | 'widgets'>;

export type { RaceOffSettings, RaceSettingRules, RaceSettings, SettingRaceGroup };
