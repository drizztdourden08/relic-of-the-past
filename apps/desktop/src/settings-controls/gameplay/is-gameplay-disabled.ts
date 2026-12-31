/* @layer renderer-components @kind logic */
import type { GameSettings } from '@rotp/features';
import { controlSchemeOf } from '@rotp/features';
import { FLUID_WORLD_PART_KEYS } from './fluid-world-part-keys.constants';
import { PATH_LOOK_KEYS } from './path-look-keys.constants';
import { RUN_RULE_KEYS }from './run-rule-keys.constants';

const isGameplaySettingDisabled = (key: string, settings: GameSettings): boolean => {
  if (key === 'saveHoldDuration') return !settings.enhancedSaveSlotShortcut;
  if (key === 'autoSaveIntervalSeconds') return !settings.autoSaveEnabled;
  if (key === 'autoSaveMaxEntries') return !settings.autoSaveEnabled;
  if (key === 'turboSpeed') return !settings.turboEnabled;
  if (PATH_LOOK_KEYS.has(key)) return !settings.pathOnClick;
  if (FLUID_WORLD_PART_KEYS.has(key)) return !settings.fluidWorld;
  if (RUN_RULE_KEYS.has(key)) return !settings.runTimerEnabled;
  if (key === 'trackerHidesTo') return !settings.trackerHides;
  if (key === 'mapOnSelect') return controlSchemeOf(settings) === 'modern';
  return false;
};

export { isGameplaySettingDisabled };
