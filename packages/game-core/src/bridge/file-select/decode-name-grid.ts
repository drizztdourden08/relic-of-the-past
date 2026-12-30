/* @layer bridge-wasm @kind logic */
import { readU16 } from '../wasm-call';
import { CELL_KINDS, CELL_WORD_MASK, GRID_CELLS_AT, LETTER_CELL } from './file-select.constants';
import type { NameCell, NameGrid } from './file-select.type';

const cellOf = (value: number): NameCell => (
  value >= LETTER_CELL ? { kind: 'letter', word: value & CELL_WORD_MASK } : { kind: CELL_KINDS[value] ?? 'none', word: 0 }
);

const decodeNameGrid = (heap: Uint8Array, p: number): NameGrid => {
  const rows = readU16(heap, p);
  const columns = readU16(heap, p + 2);
  return {
    rows, columns, cells: Array.from({ length: rows * columns }, (_, i) => cellOf(readU16(heap, p + GRID_CELLS_AT + i * 2))),
  };
};

export { decodeNameGrid };
