/* @layer bridge-wasm @kind logic */
const sameList = <T extends Uint8Array | Uint16Array>(known: T, now: T): boolean => known.length === now.length && known.every((value: number, at: number) => value === now[at]);

export { sameList };
