/* @layer shared-together @kind logic */
const byteReader = (bytes: Uint8Array) => {
  let at = 0;
  const byte = (): number => bytes[at++] ?? 0;

  return {
    byte,
    word: (): number => byte() | (byte() << 8),
    take: (count: number): Uint8Array => {
      const taken = bytes.slice(at, at + count);
      at += count;
      return taken;
    },
    isDone: (): boolean => at >= bytes.length,
    isWhole: (): boolean => at === bytes.length,
  };
};

export { byteReader };
