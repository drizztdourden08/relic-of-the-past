/* @layer renderer-lib @kind logic */
const bytesEqual = (a: Uint8Array | null, b: Uint8Array): boolean => {
  if (a === null || a.length !== b.length) return false;
  return a.every((value, index) => value === b[index]);
};

export { bytesEqual };
