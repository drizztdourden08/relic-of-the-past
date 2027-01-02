/* @layer renderer-app @kind constants */
import { BUNDLE_FIXES, GBA_STORES, PICTURE_PARTS, PICTURE_PRESET_KEY } from '@rotp/features';
import { DEVICE_KEYS, VOLUME_ROWS } from './audio/audio-controls.constants';
import { COLOR_KEYS } from './hud/hud-controls.constants';
import { PARTS_PREFIX } from './improvements/improvement-keys.constants';
import { SESSION_ITEMS } from './online/online-rows.constants';
import { SWIPE_KEYS } from './original-picture/original-picture.constants';
import { STARTUP_ROW_KEYS } from './startup/startup.constants';

const OWN_ROW_KEYS: ReadonlySet<string> = new Set<string>([
  'aspectRatio', 'vsync', 'performanceLogging', 'linkSprite',
  'turboSpeed', 'walkSpeed', 'breakPotsWithSword', 'extraDungeon', 'flyingTilesMode', 'flyingTileDesign', 'flyingTileSet', 'dialogSpeed', 'dialogHoldToAccelerate', 'saveHoldDuration',
  'enableMSU', ...DEVICE_KEYS, ...Object.keys(VOLUME_ROWS),
  'hudStyle', 'hudLayout', 'hudStreamerMode', 'hudRatio', 'fileSelectLook', 'titleSword', 'dialogFontScale', 'dialogStrokeWidth', 'dialogTextureScale', ...COLOR_KEYS,
  ...Object.keys(SESSION_ITEMS),
  PICTURE_PRESET_KEY, ...PICTURE_PARTS.map((part) => `${PARTS_PREFIX}${part}`),
  ...SWIPE_KEYS, 'sanctuaryAccount', 'notifications', ...STARTUP_ROW_KEYS,
  ...BUNDLE_FIXES.map((fix) => fix.id),
]);

const HAPTICS_PREFIX = 'haptics.';
const SPRITE_PREFIX = 'environmentSpriteToggles.';

const OWN_ROW_PREFIXES: readonly string[] = [HAPTICS_PREFIX, SPRITE_PREFIX, ...GBA_STORES.map((store) => `${store}.`)];

export { OWN_ROW_KEYS, OWN_ROW_PREFIXES };
