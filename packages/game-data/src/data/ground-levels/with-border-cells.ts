/* @layer shared-game-data @kind logic */
import { borderCellsOf } from './border-cells-of';
import { cellsBeside } from './cells-beside';
import type { GroundCell, GroundLevels } from './ground-levels.type';
import { joinFloors } from './join-floors';

const levelBeside = (cells: readonly GroundCell[], cell: number, size: number): GroundCell => cellsBeside(cell, size).map((next) => cells[next]).find((level) => typeof level === 'number') ?? null;

const withBorderCells = (known: GroundLevels, area: number): GroundLevels => {
  const { open, cliff } = borderCellsOf(area), cells = [...known.cells];
  if (open.length === 0 && cliff.length === 0) return known;
  for (const cell of cliff) cells[cell] = 'cliff';
  let waiting = open.filter((cell) => cells[cell] === 'cliff');
  while (waiting.length > 0) {
    const found = waiting.map((cell) => [cell, levelBeside(cells, cell, known.size)] as const).filter(([, level]) => level !== null);
    if (found.length === 0) break;
    for (const [cell, level] of found) cells[cell] = level;
    waiting = waiting.filter((cell) => cells[cell] === 'cliff');
  }
  joinFloors(cells, open, known.size);
  return { ...known, cells };
};

export { withBorderCells };
