/* @layer bridge-wasm @kind logic */
const valueOr = (counts: ReadonlyMap<number, number>, key: number, none = 0): number => counts.get(key) ?? none;

export { valueOr };
