/* @layer shared-asset-extraction @kind constants */
import type { RecoloredItem } from './item-picture-source.type';

const ITEM_BOX_TABLE = 0x0816b880;

const ITEM_BOX_BYTES = 8;

const QUARTERS = 4;

const ITEM_SHEETS = [223, 224, 222] as const;

const TILE_BYTES = 32;

const TILE_SIDE = 8;

const HUD_COLOR_GROUPS = 0x083bdd68;

const HUD_GROUP_STRIDE = 32;

const HUD_GROUP_COLORS = 4;

const MENU_COLOR_ROWS = 0x083bf758;

const FIRST_MENU_ROW = 8;

const ROW_COLORS = 16;

const ITEM_FILE_SCALE = 2;

const RECOLORED_ITEMS: readonly RecoloredItem[] = [
  { box: 2, files: ['gba-bow'], words: [0x28ba, 0x284a, 0x2849, 0x28cb] },
  { box: 14, files: ['gba-magic-powder'], words: [0x203b, 0x203c, 0x203d, 0x203e] },
  { box: 28, files: ['gba-hammer'], words: [0x20b6, 0x20b7, 0x20c6, 0x20c7] },
  { box: 38, files: ['gba-shovel'], words: [0x20d0, 0x20d1, 0x20e0, 0x20e1] },
  { box: 45, files: ['gba-bottle-fairy'], words: [0x2855, 0x6855, 0x2c57, 0x2c5a] },
  { box: 46, files: ['gba-bottle-bee', 'gba-bottle-good-bee'], words: [0x2837, 0x2838, 0x2839, 0x283a] },
  { box: 62, files: ['gba-pegasus-boots'], words: [0x3429, 0x342a, 0x342b, 0x342c] },
  { box: 70, files: ['gba-master-sword'], words: [0x2c8a, 0x2c65, 0x2474, 0x3d26] },
  { box: 71, files: ['gba-tempered-sword'], words: [0x248a, 0x2465, 0x3c74, 0x2d48] },
  { box: 72, files: ['gba-golden-sword'], words: [0x288a, 0x2865, 0x2c74, 0x2d39] },
  { box: 75, files: ['gba-fire-shield'], words: [0x34ff, 0x74ff, 0x349f, 0x749f] },
];

export {
  FIRST_MENU_ROW, HUD_COLOR_GROUPS, HUD_GROUP_COLORS, HUD_GROUP_STRIDE, ITEM_BOX_BYTES, ITEM_BOX_TABLE, ITEM_FILE_SCALE, ITEM_SHEETS,
  MENU_COLOR_ROWS, QUARTERS, RECOLORED_ITEMS, ROW_COLORS, TILE_BYTES, TILE_SIDE,
};
