/* @layer shared-asset-extraction @kind constants */
const MENU_SWORD_SHEET = 0x0827c5cc;
const MENU_SWORD_TILES = [0x6e, 0x6f, 0x7e, 0x7f] as const;
const MENU_SWORD_COLOURS: Readonly<Record<string, number>> = {
  'palace-sword-green': 0x083bf778,
  'palace-sword-red': 0x083bf758,
  'palace-sword-blue': 0x083bf798,
  'palace-sword-purple': 0x083bf7d8,
  'palace-sword-missing': 0x083bf7f8,
};
const PALACE_BASKET_FILE = 'palace-basket';
const PALACE_PICTURE_SCALE = 2;
const PICTURE_TILE_BYTES = 32;
const PICTURE_TILE_SIDE = 8;
const PICTURE_COLOURS = 16;
const SWORD_COLUMNS = 2;
const BASKET_COLUMNS = 4;

export {
  BASKET_COLUMNS, MENU_SWORD_COLOURS, MENU_SWORD_SHEET, MENU_SWORD_TILES, PALACE_BASKET_FILE, PALACE_PICTURE_SCALE,
  PICTURE_COLOURS, PICTURE_TILE_BYTES, PICTURE_TILE_SIDE, SWORD_COLUMNS,
};
