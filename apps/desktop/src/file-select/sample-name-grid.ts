/* @layer renderer-hud @kind logic */
import { encodePlayerName } from '@rotp/game-core';
import type { NameCell, NameCellKind, NameGrid } from '@rotp/game-core';
import { GRID_START } from './file-select.constants';
import { SAMPLE_ROWS } from './sample-files.constants';

const COLUMNS = 32;
const LAST_ROW = SAMPLE_ROWS.length - 1;
const CONTROLS: Readonly<Partial<Record<string, NameCellKind>>> = { '<': 'back', '>': 'forward', E: 'end' };

const cellAt = (row: number, column: number): NameCell => {
  const letter = SAMPLE_ROWS[row]?.[(column - GRID_START + COLUMNS) % COLUMNS] ?? ' ';
  if (letter === ' ') return { kind: 'none', word: 0 };
  if (row === LAST_ROW) return { kind: CONTROLS[letter] ?? 'none', word: 0 };
  return { kind: 'letter', word: encodePlayerName(letter)?.[0] ?? 0 };
};

const sampleNameGrid = (): NameGrid => ({
  rows: SAMPLE_ROWS.length,
  columns: COLUMNS,
  cells: Array.from({ length: SAMPLE_ROWS.length * COLUMNS }, (_, i) => cellAt(Math.floor(i / COLUMNS), i % COLUMNS)),
});

export { sampleNameGrid };
