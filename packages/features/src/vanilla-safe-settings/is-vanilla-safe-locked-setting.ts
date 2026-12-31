/* @layer shared-features @kind logic */
import { LOCKED_GROUP_KEYS, LOCKED_SETTING_KEYS } from './vanilla-safe-settings.constants';

const isVanillaSafeLockedSetting = (key: string): boolean =>
  LOCKED_SETTING_KEYS.has(key) || LOCKED_GROUP_KEYS.some((group) => key === group || key.startsWith(`${group}.`));

export { isVanillaSafeLockedSetting };
