/* @layer bridge-wasm @kind logic */
const cellHash = (x: number, y: number): number => {
  const mixed = Math.imul(x, 0x9e3779b1) ^ Math.imul(y, 0x85ebca77), turned = Math.imul(mixed ^ (mixed >>> 15), 0x2c1b3c6d);
  return ((turned ^ (turned >>> 13)) >>> 0) / 2 ** 32;
};

export { cellHash };
