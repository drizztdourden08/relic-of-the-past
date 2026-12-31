/* @layer shared-game-data @kind logic */
const cellsBeside = (cell: number, size: number): readonly number[] =>
  [cell - size, cell + size, ...(cell % size > 0 ? [cell - 1] : []), ...(cell % size < size - 1 ? [cell + 1] : [])].filter((next) => next >= 0 && next < size * size);

export { cellsBeside };
