/* @layer bridge-wasm @kind logic */
import { readU8 } from '../wasm-call';
import { decodeSaveFile } from './decode-save-file';
import { ASKS_SAVED, FILES_AT, FILE_COUNT, FILE_VIEW_BYTES, OFFER_BITS, PLACES_MASK } from './file-select.constants';
import type { FileSelectFrame, NewGamePage } from './file-select.type';

const newGameOf = (bits: number): NewGamePage | null => {
  if ((bits & OFFER_BITS.question) !== 0) return 'question';
  return (bits & OFFER_BITS.refused) !== 0 ? 'refused' : null;
};

const decodeFileSelect = (heap: Uint8Array, p: number): FileSelectFrame => ({
  module: readU8(heap, p), submodule: readU8(heap, p + 1), brightness: readU8(heap, p + 2),
  cursor: readU8(heap, p + 3), source: readU8(heap, p + 4), target: readU8(heap, p + 5),
  lineFiles: [readU8(heap, p + 6), readU8(heap, p + 7)],
  erased: readU8(heap, p + 8), gridColumn: readU8(heap, p + 9), gridRow: readU8(heap, p + 10),
  box: readU8(heap, p + 11), named: readU8(heap, p + 12),
  startPlaces: readU8(heap, p + 13) & PLACES_MASK, asksSavedPlace: (readU8(heap, p + 13) & ASKS_SAVED) !== 0,
  newGame: newGameOf(readU8(heap, p + 13)),
  startChoice: readU8(heap, p + 14),
  hasTileLetters: readU8(heap, p + 15) === 1,
  files: Array.from({ length: FILE_COUNT }, (_, k) => decodeSaveFile(heap, p + FILES_AT + k * FILE_VIEW_BYTES)),
});

export { decodeFileSelect };
