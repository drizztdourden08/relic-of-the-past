/* @layer bridge-wasm @kind logic */
const between = (from: number, to: number, share: number): number => from + (to - from) * share;

export { between };
