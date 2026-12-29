/* @layer bridge-wasm @kind constants */
import { CUT_CONTENT_KEYS } from '@rotp/features';
import type { GameSettings } from '@rotp/features';

const RAW_FEATURE_KEYS = [
  'extendedRendering', 'linearWorldTilemap', 'ultrawideRendering', 'tallRendering',
  'widescreenSprites', 'widescreenVisualFixes', 'cameraLockToViewport', 'smoothTransitions',
  'perGroupVolume', 'autoSkipDialog',
  'prefillFileName', 'extendedLetters',
  'coloredRupees', 'itemSheen', 'archeryNeedsBow', 'wallmastersStayDefeated', 'groveGames',
  'clearOldRoomEnemies', 'spriteReplacement',
  'jaFileSelectStyle', 'mapMemory',
  'langMenuScreens', 'langPauseWords', 'langMapLabels', 'langEndingCredits',
  ...CUT_CONTENT_KEYS,
] as const satisfies readonly (keyof GameSettings)[];

const WIDESCREEN_FIX_BUNDLE = 'WidescreenVisualFixes';

const GAME_CHANGING_FIX_BUNDLE = 'GameChangingBugFixes';

export { GAME_CHANGING_FIX_BUNDLE, RAW_FEATURE_KEYS, WIDESCREEN_FIX_BUNDLE };
