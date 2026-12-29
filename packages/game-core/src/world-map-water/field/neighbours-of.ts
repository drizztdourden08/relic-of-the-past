/* @layer bridge-wasm @kind logic */
const STEPS = [-1, 0, 1];

const neighboursOf = (at: number, size: number): number[] => {
  const x = at % size;
  const y = Math.floor(at / size);
  return STEPS.flatMap((dy) => STEPS.map((dx) => [x + dx, y + dy] as const))
    .filter(([nx, ny]) => (nx !== x || ny !== y) && nx >= 0 && ny >= 0 && nx < size && ny < size)
    .map(([nx, ny]) => ny * size + nx);
};

export { neighboursOf };
