/* @layer bridge-wasm @kind constants */
import { CUT_CONTENT_KEYS, FLUID_WORLD_MASTER, FLUID_WORLD_PARTS, ORIGINAL_QUIRK_KEYS, ORIGINAL_QUIRKS_MASTER } from '@rotp/features';
import type { GameSettings } from '@rotp/features';

const RAW_FEATURE_KEYS = [
  'extendedRendering', 'linearWorldTilemap', 'ultrawideRendering', 'tallRendering',
  'widescreenSprites', 'widescreenVisualFixes', 'cameraLockToViewport', 'smoothTransitions',
  'perGroupVolume', 'autoSkipDialog',
  'prefillFileName', 'extendedLetters',
  'coloredRupees', 'itemSheen', 'archeryNeedsBow', 'quickFloorSwitches', 'smoothShutters', 'wallmastersStayDefeated', 'groveGames',
  'clearOldRoomEnemies', 'statuesAnyWay', 'spriteReplacement',
  'mapMemory',
  'langMenuScreens', 'langPauseWords', 'langMapLabels', 'langEndingCredits',
  'oppositeDirections',
  ...CUT_CONTENT_KEYS,
  ORIGINAL_QUIRKS_MASTER,
  ...ORIGINAL_QUIRK_KEYS,
  FLUID_WORLD_MASTER,
  ...FLUID_WORLD_PARTS,
] as const satisfies readonly (keyof GameSettings)[];

const WIDESCREEN_FIX_BUNDLE = 'WidescreenVisualFixes';

const GAME_CHANGING_FIX_BUNDLE = 'GameChangingBugFixes';

export { GAME_CHANGING_FIX_BUNDLE, RAW_FEATURE_KEYS, WIDESCREEN_FIX_BUNDLE };
