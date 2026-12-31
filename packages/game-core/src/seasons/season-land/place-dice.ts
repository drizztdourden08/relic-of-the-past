/* @layer bridge-wasm @kind logic */
const mixBits = (value: number): number => {
  const first = Math.imul(value ^ (value >>> 16), 0x7feb352d), second = Math.imul(first ^ (first >>> 15), 0x846ca68b);
  return (second ^ (second >>> 16)) >>> 0;
};

const placeDice = (x: number, y: number, turn: number): number =>
  mixBits(Math.imul(x, 0x9e3779b1) ^ mixBits(Math.imul(y, 0x85ebca77) + Math.imul(turn, 0xc2b2ae3d))) / 2 ** 32;

export { placeDice };
