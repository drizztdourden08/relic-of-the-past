/* @layer shared @kind constants */
import type { CutContentSettings } from '../settings/cut-content-settings.type';

const CUT_CONTENT_KEYS = [
  'skullStatue',
  'quarterMagic',
  'duckWingFrame',
  'bullyFriendSad',
  'soldierHelmets',
  'cannonTroopers',
  'largeHylianGlyphs',
  'wantedSignName',
  'originalEasternSymbol',
] as const satisfies readonly (keyof CutContentSettings)[];

export { CUT_CONTENT_KEYS };
