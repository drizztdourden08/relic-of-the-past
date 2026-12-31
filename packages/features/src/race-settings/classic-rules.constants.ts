/* @layer shared-features @kind constants */
import type { RaceAllow, RaceGroup, RaceSetup } from '@rotp/run-record';
import { CLASSIC_SETTINGS } from './classic-settings.constants';
import type { RaceOffSettings, RaceSettingRules } from './race-settings.type';

const RACE_OFF_SETTINGS: RaceOffSettings = {
  developerToolsEnabled: false,
  experimentalFeaturesEnabled: false,
  inRace: true,
  devNavigationData: false,
  allowDebugLogging: false,
  vanillaSafe: false,
  fluidWorld: false,
  fluidLand: false,
  fluidDoors: false,
  fluidRooms: false,
  fluidStairs: false,
  fluidBird: false,
  fluidPlaces: false,
};

const TRACKER_WIDGETS: readonly string[] = ['checks', 'inventory'];

const CHEATS_WIDGET = 'cheats';

const RACE_WIDGETS: readonly string[] = ['timer', 'checks', 'inventory', 'controls', 'music', CHEATS_WIDGET];

const CLASSIC_WIDGETS: readonly string[] = ['timer', 'checks', 'inventory', 'controls', 'music'];

const CLASSIC_ALLOW: RaceAllow = { states: false, turbo: false, cheats: false, pause: false };

const CLASSIC_OWN_GROUPS: readonly RaceGroup[] = ['sprite', 'hud'];

const CLASSIC_RULES: RaceSettingRules & Pick<RaceSetup, 'packs'> = {
  settings: { ...CLASSIC_SETTINGS },
  ownGroups: CLASSIC_OWN_GROUPS,
  packs: [],
  widgets: CLASSIC_WIDGETS,
  allow: CLASSIC_ALLOW,
};

export { CHEATS_WIDGET, CLASSIC_RULES, RACE_OFF_SETTINGS, RACE_WIDGETS, TRACKER_WIDGETS };
