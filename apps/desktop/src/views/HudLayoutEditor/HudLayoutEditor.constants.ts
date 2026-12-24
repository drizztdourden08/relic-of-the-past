/* @layer renderer-components @kind constants */
import { GROUND_TILE_SPRITE_DEFINITIONS } from '@rotp/game-data';
import type { EditorGround } from './HudLayoutEditor.type';

const GLYPH_IMAGE_TYPES = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg'];

const EDITOR_GROUNDS: readonly EditorGround[] = GROUND_TILE_SPRITE_DEFINITIONS
  .map((sprite) => ({ file: sprite.file, label: sprite.label }));

const GROUND_TILE = 32;

const HUD_BLACK = '#000000';
const HUD_WHITE = '#ffffff';

const PANEL_WIDTHS = { wide: 320, narrow: 240, narrowBelow: 1280 };

const OUTLINE_PANEL = { storageKey: 'hud-editor.outline', minWidth: 200, maxWidth: 480 };

const INSPECTOR_PANEL = { storageKey: 'hud-editor.inspector', minWidth: 220, maxWidth: 480 };

const COUNT_STEP = 1;
const ANGLE_STEP = 15;
const MS_STEP = 10;

export {
  ANGLE_STEP, COUNT_STEP, EDITOR_GROUNDS, GLYPH_IMAGE_TYPES,
  GROUND_TILE, HUD_BLACK, HUD_WHITE, INSPECTOR_PANEL, MS_STEP, OUTLINE_PANEL, PANEL_WIDTHS,
};
