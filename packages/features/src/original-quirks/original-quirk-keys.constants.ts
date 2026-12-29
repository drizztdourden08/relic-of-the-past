/* @layer shared @kind constants */
import type { OriginalQuirkSettings } from '../settings/original-quirk-settings.type';

const ORIGINAL_QUIRKS_MASTER = 'japaneseBehaviour' satisfies keyof OriginalQuirkSettings;

const ORIGINAL_QUIRK_KEYS = [
  'jaDashItems',
  'jaSwimAnyone',
  'jaMirrorBlocks',
  'jaSuperBunny',
  'jaScreenEdges',
  'jaFallTouch',
  'jaBombRecoil',
] as const satisfies readonly (keyof OriginalQuirkSettings)[];

export { ORIGINAL_QUIRK_KEYS, ORIGINAL_QUIRKS_MASTER };
