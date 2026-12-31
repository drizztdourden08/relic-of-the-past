/* @layer shared-features @kind constants */
import { GBA_STORES } from '../gba';
import { PICTURE_PARTS_KEY } from '../picture-parts/picture-parts.constants';
import { VANILLA_SAFE_LOCKED_SETTINGS } from './vanilla-safe-locked-settings.constants';

const LOCKED_GROUP_KEYS: readonly string[] = ['haptics', PICTURE_PARTS_KEY, ...GBA_STORES];

const LOCKED_SETTING_KEYS: ReadonlySet<string> = new Set(VANILLA_SAFE_LOCKED_SETTINGS);

export { LOCKED_GROUP_KEYS, LOCKED_SETTING_KEYS };
