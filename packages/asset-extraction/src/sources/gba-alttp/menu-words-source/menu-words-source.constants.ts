/* @layer shared-asset-extraction @kind constants */
import type { MenuLanguage } from './menu-words-source.type';

const LETTER = 0x150;

/** English, French, German, Spanish, Italian: the order the core knows them by (handheld/menu_words.h). */
const MENU_LANGUAGES: readonly MenuLanguage[] = [
  { index: 1, sheets: [0x0827d030, 0x0827d658, 0x0827cbfc, 0x0827c5cc], items: [0x1f8, 0x1f9, 0x1fa, 0x1fb], actions: [LETTER + 3, LETTER + 14] },
  { index: 3, sheets: [0x0827fdac, 0x08280430, 0x0827f96c, 0x0827f37c], items: [0x1f0, 0x1f1, 0x1f2, 0x1f3, 0x1f4], actions: [0x1f5, 0x1f6, 0x1f7, 0x1f8, 0x1f9] },
  { index: 4, sheets: [0x08282cf8, 0x08283398, 0x0828286c, 0x08282224], items: [0x1f0, 0x1f1, 0x1f2, 0x1f3], actions: [0x1f4, 0x1f5, 0x1f6, 0x1f7, 0x1f8] },
  { index: 5, sheets: [0x08285c34, 0x08286298, 0x082857f4, 0x08285230], items: [0x1f0, 0x1f1, 0x1f2, 0x1f3, 0x1f4, 0x1f5], actions: [0x1f6, 0x1f7, 0x1f8, 0x1f9, 0x1fa] },
  { index: 6, sheets: [0x08288b20, 0x082891a0, 0x0828868c, 0x08288094], items: [0x1f0, 0x1f1, 0x1f2, 0x1f3, 0x1f4, 0x1f5, 0x1f6], actions: [0x1f7, 0x1f8, 0x1f9, 0x1fa, 0x1fb] },
];

const NAME_WORDS = 16;

/** Lists of addresses by language, each with the number of names behind it. */
const NAME_TABLES: readonly { readonly list: number; readonly names: number }[] = [
  { list: 0x0816df40, names: 24 }, { list: 0x0816df5c, names: 8 }, { list: 0x0816df78, names: 1 }, { list: 0x0816df94, names: 1 },
  { list: 0x0816dfb0, names: 2 }, { list: 0x0816dfcc, names: 3 },
];

const ACTION_LIST = 0x0816dfe8;
const ACTION_WORDS = 5;

/** Lift, read, talk, pull, run, swim: where each stands in the table of its language. */
const ACTION_PLACES: readonly number[] = [5, 15, 25, 35, 45, 55];
const LIFT_MARK = 0x144;
const LIFT_MARKS: readonly number[] = [0x145, 0x146];

/** Pendants, crystals and equipment. */
const HEADING_LISTS: readonly number[] = [0x0816bd1c, 0x0816bd98, 0x0816bca0];
const HEADING_WORDS = 8;

const TILE_MASK = 0x3ff;
const SHEET_TILES = 0x80;
const EMPTY_TILES: readonly number[] = [0xf5, 0xf9];
const NO_TILE = 0xffff;

export {
  ACTION_LIST, ACTION_PLACES, ACTION_WORDS, EMPTY_TILES, HEADING_LISTS, HEADING_WORDS, LIFT_MARK, LIFT_MARKS, MENU_LANGUAGES,
  NAME_TABLES, NAME_WORDS, NO_TILE, SHEET_TILES, TILE_MASK,
};
