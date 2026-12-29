/* @layer shared-features @kind logic */
import type { RaceSetup } from '@rotp/run-record';
import type { GameSettings } from '../settings/settings.type';
import { isVanillaSafeLockedSetting } from '../vanilla-safe-settings/is-vanilla-safe-locked-setting';
import { FEATURES_BY_ID } from '../feature-registry/feature-registry.constants';
import { CLASSIC_SETTINGS } from './classic-settings.constants';

const heldByVanillaSafe = (key: string): boolean =>
  isVanillaSafeLockedSetting(key) || FEATURES_BY_ID[key]?.affectsVanillaParity === true;

const hostSettingsFrom = (settings: GameSettings): RaceSetup['settings'] => {
  const entries = Object.entries(CLASSIC_SETTINGS).map(([key, classic]) => {
    const mine = settings[key as keyof GameSettings];
    const keepsClassic = mine === undefined || (settings.vanillaSafe && heldByVanillaSafe(key));
    return [key, keepsClassic ? classic : mine];
  });
  return Object.fromEntries(entries) as RaceSetup['settings'];
};

export { hostSettingsFrom };
