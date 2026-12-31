/* @layer bridge-wasm @kind logic */
const createDice = (start: number): (() => number) => {
  let seed = start;
  return () => {
    seed = (Math.imul(seed ^ (seed >>> 15), 0x2c1b3c6d) + 0x9e3779b9) | 0;
    seed ^= seed >>> 13;
    return (seed >>> 0) / 2 ** 32;
  };
};

export { createDice };
