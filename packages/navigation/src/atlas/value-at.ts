/* @layer bridge-wasm @kind logic */
const valueAt = (list: ArrayLike<number>, at: number, none = 0): number => list[at] ?? none;

export { valueAt };
