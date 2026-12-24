/* @layer renderer-hud @kind logic */
const heldBits = (value: number, count: number): number =>
  Array.from({ length: count }, (_, bit) => (value >> bit) & 1).reduce((sum, bit) => sum + bit, 0);

export { heldBits };
