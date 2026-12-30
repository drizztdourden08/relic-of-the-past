/* @layer bridge-wasm @kind logic */
const cellsBeside = (cell: number, cols: number, cells: number): number[] => {
  const col = cell % cols, inRow = [...(col > 0 ? [cell - 1] : []), ...(col < cols - 1 ? [cell + 1] : [])];
  return [...inRow, cell - cols, cell + cols].filter((next) => next >= 0 && next < cells);
};

export { cellsBeside };
