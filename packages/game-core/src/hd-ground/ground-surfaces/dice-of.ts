/* @layer bridge-wasm @kind logic */
const diceOf = (x: number, y: number): number => {
  let seed = Math.imul(x + 7, 0x9e3779b1) ^ Math.imul(y + 13, 0x85ebca77);
  seed ^= seed >>> 15;
  seed = Math.imul(seed, 0x2c1b3c6d);
  return (seed ^ (seed >>> 12)) >>> 8;
};

export { diceOf };
