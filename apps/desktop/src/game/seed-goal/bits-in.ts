/* @layer bridge-wasm @kind logic */
const bitsIn = (value: number): number => value.toString(2).split('1').length - 1;

export { bitsIn };
