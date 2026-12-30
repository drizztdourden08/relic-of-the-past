/* @layer bridge-wasm @kind logic */
const sameList = (known: Uint16Array, now: Uint16Array): boolean => known.length === now.length && known.every((word, at) => word === now[at]);

export { sameList };
