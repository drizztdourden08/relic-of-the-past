/* @layer shared-storage @kind constants */
const KiB = 1024;

const SPRITE_PACK_LIMITS = {
  entries: 300,
  manifestBytes: 512 * KiB,
  licenseBytes: 256 * KiB,
  sheetBytes: 256 * KiB,
  previewBytes: 1024 * KiB,
  unpackedBytes: 16 * 1024 * KiB,
} as const;

const SPRITE_CELL_SIZE = 8;

const SPRITE_SHEET_WIDTH = 128;

const SPRITE_SHEET_MAX_HEIGHT = 256;

const SPRITE_PREVIEW_MAX_SIDE = 2048;

const SPRITE_JSON_INDENT = 2;

const SPRITE_DETAIL_MAX = 80;

const SPRITE_PACK_DATE = new Date(Date.UTC(2000, 0, 1));

export {
  SPRITE_CELL_SIZE, SPRITE_DETAIL_MAX, SPRITE_JSON_INDENT, SPRITE_PACK_DATE, SPRITE_PACK_LIMITS, SPRITE_PREVIEW_MAX_SIDE,
  SPRITE_SHEET_MAX_HEIGHT, SPRITE_SHEET_WIDTH,
};
