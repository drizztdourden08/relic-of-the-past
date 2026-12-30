/* @layer bridge-wasm @kind logic */
const mixed = (value: number): number => {
  const first = Math.imul(value ^ (value >>> 16), 0x7feb352d), second = Math.imul(first ^ (first >>> 15), 0x846ca68b);
  return (second ^ (second >>> 16)) >>> 0;
};

const windDice = (seed: number, hour: number, turn: number): number =>
  (mixed(Math.imul(hour | 0, 0x9e3779b1) ^ mixed(Math.imul(seed | 0, 0x85ebca77) + Math.imul(turn, 0xc2b2ae3d))) + 0.5) / 2 ** 32;

export { windDice };
