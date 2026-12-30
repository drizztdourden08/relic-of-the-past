/* @layer bridge-wasm @kind logic */
const isBeside = (footing: Float32Array, cell: number, width: number, isObject: boolean): boolean =>
  (footing[cell - 1] ?? 0) > 0 === isObject || (footing[cell + 1] ?? 0) > 0 === isObject
  || (footing[cell - width] ?? 0) > 0 === isObject || (footing[cell + width] ?? 0) > 0 === isObject;

const objectEdges = (footing: Float32Array, entries: Uint8Array, { width, wanted, isObject }: { width: number; wanted: Uint8Array; isObject: boolean }): number[] => {
  const found: number[] = [];
  for (let cell = width; cell < entries.length - width; cell += 1) {
    if (wanted[entries[cell] ?? 0] !== 1 || (footing[cell] ?? 0) > 0 !== isObject) continue;
    if (isBeside(footing, cell, width, !isObject)) found.push(cell);
  }
  return found;
};

export { objectEdges };
