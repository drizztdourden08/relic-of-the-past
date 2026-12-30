/* @layer bridge-wasm @kind logic */
const sameRoom = (known: Uint16Array, words: Uint16Array): boolean => known.length === words.length && known.every((word, at) => word === words[at]);

export { sameRoom };
