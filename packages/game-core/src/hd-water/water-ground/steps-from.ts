/* @layer bridge-wasm @kind logic */
const relax = (steps: number[], cols: number, order: readonly number[], way: 1 | -1): void => {
  for (const at of order) {
    const col = at % cols, side = way > 0 ? col > 0 : col < cols - 1;
    const beside = side ? steps[at - way] ?? Infinity : Infinity;
    steps[at] = Math.min(steps[at] ?? Infinity, beside + 1, (steps[at - way * cols] ?? Infinity) + 1);
  }
};

const stepsFrom = (starts: readonly boolean[], cols: number): number[] => {
  const steps = starts.map((is) => (is ? 0 : Infinity));
  const order = Array.from(starts.keys());
  relax(steps, cols, order, 1);
  relax(steps, cols, [...order].reverse(), -1);
  return steps;
};

export { stepsFrom };
