/* @layer shared-storage @kind constants */
const SPRITE_PACK_FORMAT = 'rotp-sprites';

const SPRITE_PACK_FORMAT_VERSION = 1;

const SPRITE_PACK_EXTENSION = '.rspr';

const SPRITE_PACK_FILES = {
  manifest: 'sprites.json',
  license: 'LICENSE.txt',
  sheets: 'sheets/',
  previews: 'previews/',
} as const;

const SPRITE_PACK_TEXT_LIMITS = { short: 80, credit: 200, description: 2000 } as const;

const SPRITE_SHEET_COLUMNS = 16;

const SPRITE_PALETTE_COLORS = 15;

const MAX_SPRITE_REPLACEMENTS = 1024;

const MAX_REPLACEMENT_CELLS = 512;

const MAX_REPLACEMENT_PALETTES = 8;

const MAX_ROOM_PATCHES = 64;

const MAX_SPRITE_PREVIEWS = 8;

const SPRITE_TARGET_RE = /^target-[a-z0-9][a-z0-9-]{0,63}$/;

const ROOM_PATCH_RE = /^patch-[a-z0-9][a-z0-9-]{0,63}$/;

const SPRITE_PART_KEY_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;

const SPRITE_SHEET_RE = /^sheets\/target-[a-z0-9][a-z0-9-]{0,63}\.png$/;

const SPRITE_PREVIEW_RE = /^previews\/[1-8]\.png$/;

const SPRITE_COLOR_RE = /^#[0-9a-f]{6}$/;

export {
  MAX_REPLACEMENT_CELLS, MAX_REPLACEMENT_PALETTES, MAX_ROOM_PATCHES, MAX_SPRITE_PREVIEWS, MAX_SPRITE_REPLACEMENTS,
  ROOM_PATCH_RE, SPRITE_COLOR_RE, SPRITE_PACK_EXTENSION, SPRITE_PACK_FILES, SPRITE_PACK_FORMAT, SPRITE_PACK_FORMAT_VERSION,
  SPRITE_PACK_TEXT_LIMITS, SPRITE_PALETTE_COLORS, SPRITE_PART_KEY_RE, SPRITE_PREVIEW_RE, SPRITE_SHEET_COLUMNS, SPRITE_SHEET_RE,
  SPRITE_TARGET_RE,
};
