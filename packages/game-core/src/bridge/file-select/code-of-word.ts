/* @layer bridge-wasm @kind logic */
const codeOfWord = (word: number): number => (word & 0xf) | ((word >> 1) & 0xf0);

export { codeOfWord };
