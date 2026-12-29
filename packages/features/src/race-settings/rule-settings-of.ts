/* @layer shared-features @kind logic */
import type { RaceAllow } from '@rotp/run-record';
import type { GameSettings } from '../settings/settings.type';
import { TRACKER_WIDGETS } from './classic-rules.constants';
import type { RaceSettingRules } from './race-settings.type';

const withoutStates = ({ states }: RaceAllow): Partial<GameSettings> => (states ? {} : { autoSaveEnabled: false, saveOnQuit: false });

const withoutTurbo = ({ turbo }: RaceAllow): Partial<GameSettings> => (turbo ? {} : { turboEnabled: false });

const withoutCheats = ({ cheats }: RaceAllow): Partial<GameSettings> => (cheats ? {} : { cheatsEnabled: false });

const ruleSettingsOf = ({ allow, widgets, settings }: Pick<RaceSettingRules, 'allow' | 'widgets' | 'settings'>): Partial<GameSettings> => ({
  runTimerEnabled: true,
  runSaveStatesAllowed: allow.states,
  runLoadPenaltySeconds: 0,
  runTurboAllowed: allow.turbo,
  runCheatsAllowed: allow.cheats,
  trackerEnabled: TRACKER_WIDGETS.some((id) => widgets.includes(id)),
  extraDungeon: settings.extraDungeon === true,
  pathOnClick: allow.path === true,
  ...withoutStates(allow),
  ...withoutTurbo(allow),
  ...withoutCheats(allow),
});

export { ruleSettingsOf };
