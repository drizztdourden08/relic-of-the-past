/* @layer bridge-wasm @kind constants */
import type { FileSelectPictureKind, NameCellKind, NewGamePage } from './file-select.type';

const FILES_AT = 16;
const FILE_VIEW_BYTES = 20;
const FILE_COUNT = 3;
const DEATHS_AT = 12;
const USED_AT = 14;
const NOT_FINISHED = 0xffff;

const GRID_CELLS_AT = 4;
const LETTER_CELL = 0x8000;
const CELL_WORD_MASK = 0x7fff;
const CELL_KINDS: readonly NameCellKind[] = ['none', 'back', 'forward', 'end', 'blank'];

const SMALL_SIDE = 32;

const PICTURES: Readonly<Record<FileSelectPictureKind, { which: number; width: number; height: number }>> = {
  'file-1': { which: 0, width: SMALL_SIDE, height: SMALL_SIDE },
  'file-2': { which: 1, width: SMALL_SIDE, height: SMALL_SIDE },
  'file-3': { which: 2, width: SMALL_SIDE, height: SMALL_SIDE },
  'fairy-up': { which: 3, width: SMALL_SIDE, height: SMALL_SIDE },
  'fairy-down': { which: 4, width: SMALL_SIDE, height: SMALL_SIDE },
  ground: { which: 5, width: 256, height: 224 },
};

const COLOR_BYTES = 4;
const ASKS_SAVED = 0x80;
const PLACES_MASK = 0x1f;
const OFFER_BITS: Readonly<Record<NewGamePage, number>> = { question: 0x40, refused: 0x20 };

export {
  ASKS_SAVED, CELL_KINDS, CELL_WORD_MASK, COLOR_BYTES, DEATHS_AT, FILES_AT, FILE_COUNT, FILE_VIEW_BYTES, GRID_CELLS_AT, LETTER_CELL, NOT_FINISHED,
  OFFER_BITS, PICTURES, PLACES_MASK, SMALL_SIDE, USED_AT,
};
