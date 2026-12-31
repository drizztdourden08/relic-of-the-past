/* @layer shared-game-data @kind logic */
import { BORDER_CELL_FILES } from './ground-levels.constants';

const cellsOf = (runs: readonly number[] = []): readonly number[] =>
  runs.flatMap((from, at) => (at % 2 === 0 ? Array.from({ length: runs[at + 1] ?? 0 }, (_, along) => from + along) : []));

const borderCellsOf = (area: number): { open: readonly number[]; cliff: readonly number[] } => {
  const { open, cliff } = Object.values(BORDER_CELL_FILES)[0]?.areas[area] ?? {};
  return { open: cellsOf(open), cliff: cellsOf(cliff) };
};

export { borderCellsOf };
