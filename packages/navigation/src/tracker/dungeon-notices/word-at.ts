/* @layer bridge-wasm @kind logic */
const BYTE_BITS = 8;

const wordAt = (byteAt: (offset: number) => number, offset: number): number =>
  byteAt(offset) | (byteAt(offset + 1) << BYTE_BITS);

export { wordAt };
