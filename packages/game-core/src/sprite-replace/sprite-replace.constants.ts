/* @layer bridge-wasm @kind constants */
import type { CastKind } from './sprite-replace.type';

const SPRITE_REPLACE_GATE_WORD = 4;

const SPRITE_REPLACE_GATE_BIT = 31;

const SPRITE_REPLACE_GATE_MASK = (1 << SPRITE_REPLACE_GATE_BIT) >>> 0;

const SPRITE_REPLACE_BANKS = 8;

const SPRITE_TABLE_MAGIC = 0x54505352;

const SPRITE_TABLE_VERSION = 3;

const SPRITE_TABLE_BYTES = { header: 20, cast: 8, cell: 36, streamed: 68, palette: 36, icon: 172, cellPixels: 32 } as const;

const SPRITE_TABLE_LIMITS = { targets: 1024, casts: 4096, cells: 32768, streamed: 8192, palettes: 4096, icons: 256 } as const;

const CAST_KIND_CODES: Record<CastKind, number> = { sprite: 0, follower: 1, credits: 2, intro: 3, item: 4, ancilla: 5, person: 6 };

const CAST_WHERE = { any: 0, indoors: 1, overworld: 2 } as const;

const CAST_ANY_SUBTYPE = 0xff;

const CAST_ANY_PLACE = 0xffff;

const FIRST_PAGE_SHEET = 0xff;

const ITEM_SHEET = 0xfe;

const PERSON_SHEET = 0xfd;

const PERSON_ROW = 3;

const ICON_WORDS = 4;

const ICON_COLORS_AT = 12;

const ICON_CELLS_AT = 44;

const SHEET_SLOT_TILES = 64;

const FIRST_PAGE_TILES = 256;

const PALETTE_FOLLOWS_GAME = 1;

const STREAMED_NOT_IN_SCENES = 1;

const PALETTE_ROWS = 8;

const PALETTE_ROW_COLORS = 15;

const COLOR_MAX = 0x7fff;

const SPRITE_REPLACE_PROBE = { active: 0, slots: 1, banks: 2, dropped: 3, loaded: 4, gateOpen: 5, iconTiles: 6 } as const;

export {
  CAST_ANY_PLACE, CAST_ANY_SUBTYPE, CAST_KIND_CODES, CAST_WHERE, COLOR_MAX, FIRST_PAGE_SHEET, FIRST_PAGE_TILES,
  ICON_CELLS_AT, ICON_COLORS_AT, ICON_WORDS, ITEM_SHEET,
  PALETTE_FOLLOWS_GAME, PALETTE_ROW_COLORS, PALETTE_ROWS, PERSON_ROW, PERSON_SHEET, SHEET_SLOT_TILES, SPRITE_REPLACE_BANKS, SPRITE_REPLACE_GATE_BIT,
  SPRITE_REPLACE_GATE_MASK, SPRITE_REPLACE_GATE_WORD, SPRITE_REPLACE_PROBE, SPRITE_TABLE_BYTES, SPRITE_TABLE_LIMITS, SPRITE_TABLE_MAGIC,
  SPRITE_TABLE_VERSION, STREAMED_NOT_IN_SCENES,
};
