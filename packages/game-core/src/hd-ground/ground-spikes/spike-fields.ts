/* @layer bridge-wasm @kind logic */
const spikeFields = (isSpike: (cell: number) => boolean, { cells, cols }: { cells: number; cols: number }): number[][] => {
  const seen = new Uint8Array(cells), fields: number[][] = [];
  const beside = (cell: number): number[] => [cell - cols, cell + cols, cell % cols > 0 ? cell - 1 : -1, cell % cols < cols - 1 ? cell + 1 : -1];
  for (let start = 0; start < cells; start += 1) {
    if (seen[start] || !isSpike(start)) continue;
    const field = [start];
    seen[start] = 1;
    for (const cell of field) {
      for (const next of beside(cell)) {
        if (next < 0 || next >= cells || seen[next] || !isSpike(next)) continue;
        seen[next] = 1;
        field.push(next);
      }
    }
    fields.push(field);
  }
  return fields;
};

export { spikeFields };
