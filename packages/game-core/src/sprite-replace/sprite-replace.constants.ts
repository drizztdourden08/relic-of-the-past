/* @layer bridge-wasm @kind constants */
import type { CastKind } from './sprite-replace.type';

const SPRITE_REPLACE_GATE_WORD = 4;

const SPRITE_REPLACE_GATE_BIT = 20;

const SPRITE_REPLACE_BANKS = 8;

const SPRITE_TABLE_MAGIC = 0x54505352;

const SPRITE_TABLE_VERSION = 1;

const SPRITE_TABLE_BYTES = { header: 16, cast: 8, cell: 36, palette: 36, cellPixels: 32 } as const;

const SPRITE_TABLE_LIMITS = { targets: 255, casts: 1024, cells: 4096, palettes: 1024 } as const;

const CAST_KIND_CODES: Record<CastKind, number> = { sprite: 0, follower: 1, credits: 2, intro: 3, item: 4 };

const CAST_WHERE = { any: 0, indoors: 1, overworld: 2 } as const;

const CAST_ANY_SUBTYPE = 0xff;

const CAST_ANY_PLACE = 0xffff;

const FIRST_PAGE_SHEET = 0xff;

const SHEET_SLOT_TILES = 64;

const PALETTE_FOLLOWS_GAME = 1;

export {
  CAST_ANY_PLACE, CAST_ANY_SUBTYPE, CAST_KIND_CODES, CAST_WHERE, FIRST_PAGE_SHEET, PALETTE_FOLLOWS_GAME, SHEET_SLOT_TILES,
  SPRITE_REPLACE_BANKS, SPRITE_REPLACE_GATE_BIT, SPRITE_REPLACE_GATE_WORD, SPRITE_TABLE_BYTES, SPRITE_TABLE_LIMITS,
  SPRITE_TABLE_MAGIC, SPRITE_TABLE_VERSION,
};
