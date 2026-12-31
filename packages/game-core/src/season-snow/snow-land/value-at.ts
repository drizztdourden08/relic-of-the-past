/* @layer bridge-wasm @kind logic */
const valueAt = (values: ArrayLike<number>, at: number): number => values[at] ?? 0;

export { valueAt };
