/* @layer shared-storage @kind constants */
import type { HudPackPart } from './hud-pack.type';

const HUD_PACK_FORMAT = 'rotp-hud';

const HUD_PACK_FORMAT_VERSION = 1;

const HUD_PACK_FILES = {
  manifest: 'hud.json',
  layout: 'layout.json',
  license: 'LICENSE.txt',
  glyphs: 'glyphs/',
} as const;

const HUD_PACK_PARTS: readonly HudPackPart[] = ['play', 'notices', 'startMenu', 'quickMenu'];

const HUD_PACK_TEXT_LIMITS = { short: 80, credit: 200, description: 2000 } as const;

const MAX_GLYPH_SETS = 16;

const MAX_GAME_SPRITES = 1000;

const PACK_KEY_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;

const GLYPH_POSITION_RE = /^[A-Za-z][A-Za-z0-9_]{0,31}$/;

const PICTURE_NAME_RE = /^[A-Za-z0-9_-]{1,120}\.(?:png|jpg|jpeg|gif|webp)$/;

const SPRITE_NAME_RE = /^[A-Za-z0-9_-]{1,120}(?:\/[A-Za-z0-9_-]{1,120}){0,3}$/;

export {
  GLYPH_POSITION_RE, HUD_PACK_FILES, HUD_PACK_FORMAT, HUD_PACK_FORMAT_VERSION, HUD_PACK_PARTS, HUD_PACK_TEXT_LIMITS,
  MAX_GAME_SPRITES, MAX_GLYPH_SETS, PACK_KEY_RE, PICTURE_NAME_RE, SPRITE_NAME_RE,
};
