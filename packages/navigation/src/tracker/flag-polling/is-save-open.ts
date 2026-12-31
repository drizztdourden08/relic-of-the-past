/* @layer bridge-wasm @kind logic */
const isSaveOpen = (roomPtr: number, owPtr: number): boolean => roomPtr !== 0 && roomPtr !== owPtr;

export { isSaveOpen };
