/* @layer bridge-wasm @kind logic */
const neighboursOf = (at: number, size: number): number[] => {
  const x = at % size;
  const found: number[] = [];
  for (const row of [at - size, at, at + size]) {
    if (row < 0 || row >= size * size) continue;
    if (x > 0) found.push(row - 1);
    if (row !== at) found.push(row);
    if (x < size - 1) found.push(row + 1);
  }
  return found;
};

export { neighboursOf };
