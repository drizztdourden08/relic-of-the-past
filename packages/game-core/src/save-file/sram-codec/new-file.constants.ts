/* @layer bridge-wasm @kind constants */
const NEW_FILE_WORDS: ReadonlyArray<readonly [number, number]> = [
  [0x20c, 0xf000],
  [0x20e, 0xf000],
  [0x405, 0xffff],
];

const NEW_FILE_BYTES: ReadonlyArray<readonly [number, number]> = [
  [0x36c, 0x18],
  [0x36d, 0x18],
  [0x379, 0xf8],
];

export { NEW_FILE_BYTES, NEW_FILE_WORDS };
