/* @layer renderer-app @kind logic */
const neighbourCells = (cell: number, cols: number, rows: number): number[] => {
  const col = cell % cols;
  const sides: [isInside: boolean, cell: number][] = [
    [col > 0, cell - 1], [col < cols - 1, cell + 1], [cell >= cols, cell - cols], [cell < cols * (rows - 1), cell + cols],
  ];
  return sides.flatMap(([isInside, side]) => (isInside ? [side] : []));
};

export { neighbourCells };
