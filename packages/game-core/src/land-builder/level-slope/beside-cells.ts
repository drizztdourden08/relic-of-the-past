/* @layer bridge-wasm @kind logic */
const besideCells = (cell: number, size: number): readonly number[] => [
  ...(cell % size > 0 ? [cell - 1] : []), ...(cell % size < size - 1 ? [cell + 1] : []), ...(cell >= size ? [cell - size] : []), ...(cell < size * (size - 1) ? [cell + size] : []),
];

export { besideCells };
