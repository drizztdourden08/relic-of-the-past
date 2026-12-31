/* @layer bridge-wasm @kind logic */
const spikeFields = (isSpike: (cell: number) => boolean, { cells, cols }: { cells: number; cols: number }): number[][] => {
  const seen = new Uint8Array(cells), fields: number[][] = [];
  const beside = (cell: number): number[] => [cell - cols, cell + cols, cell % cols > 0 ? cell - 1 : -1, cell % cols < cols - 1 ? cell + 1 : -1];
  const take = (field: number[], cell: number): void => {
    if (cell < 0 || cell >= cells || seen[cell] || !isSpike(cell)) return;
    seen[cell] = 1;
    field.push(cell);
  };
  const fieldFrom = (start: number): number[] => {
    const field: number[] = [];
    take(field, start);
    for (const cell of field) beside(cell).forEach((next) => take(field, next));
    return field;
  };
  for (let start = 0; start < cells; start += 1) {
    const field = fieldFrom(start);
    if (field.length > 0) fields.push(field);
  }
  return fields;
};

export { spikeFields };
