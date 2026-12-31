/* @layer bridge-wasm @kind logic */
const spikeFields = (isSpike: (cell: number) => boolean, { cells, cols }: { cells: number; cols: number }): number[][] => {
  const seen = new Uint8Array(cells), fields: number[][] = [];
  const beside = (cell: number): number[] => [cell - cols, cell + cols, cell % cols > 0 ? cell - 1 : -1, cell % cols < cols - 1 ? cell + 1 : -1];
  const isNew = (cell: number): boolean => cell >= 0 && cell < cells && !seen[cell] && isSpike(cell);
  const take = (field: number[], cell: number): void => {
    seen[cell] = 1;
    field.push(cell);
  };
  for (let start = 0; start < cells; start += 1) {
    if (!isNew(start)) continue;
    const field: number[] = [];
    take(field, start);
    for (const cell of field) for (const next of beside(cell)) if (isNew(next)) take(field, next);
    fields.push(field);
  }
  return fields;
};

export { spikeFields };
