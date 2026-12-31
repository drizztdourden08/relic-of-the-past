/* @layer packages @kind logic */
const setWord = (bytes: Uint8Array, at: number, value: number): void => {
  bytes[at] = value & 0xff;
  bytes[at + 1] = value >> 8;
};

export { setWord };
