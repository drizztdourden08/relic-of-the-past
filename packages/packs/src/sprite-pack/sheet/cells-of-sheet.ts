/* @layer shared-storage @kind logic */
import type { CheckedCell } from '../check/sprite-check.type';
import { SpriteRefused } from '../check/sprite-refused';
import { readCells } from './read-cells';
import type { SheetSource } from './sheet.type';

const cellsOfSheet = async (source: SheetSource): Promise<CheckedCell[] | null> => {
  try {
    return await readCells(source);
  } catch (err) {
    if (err instanceof SpriteRefused) return null;
    throw err;
  }
};

export { cellsOfSheet };
