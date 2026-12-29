/* @layer bridge-wasm @kind logic */
const NIBBLE = 4;
const HEX = 16;

const outlineHas = (outline: readonly string[], x: number, y: number): boolean => {
  const digit = outline[y]?.[Math.floor(x / NIBBLE)];
  if (digit === undefined) return false;
  return ((parseInt(digit, HEX) >> (NIBBLE - 1 - (x % NIBBLE))) & 1) === 1;
};

export { outlineHas };
