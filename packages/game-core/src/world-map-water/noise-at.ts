/* @layer bridge-wasm @kind logic */
const noiseAt = (a: number, b: number): number => {
  let mix = Math.imul(a + 17, 0x27d4eb2d) ^ Math.imul(b + 101, 0x165667b1);
  mix = Math.imul(mix ^ (mix >>> 15), 0x2c1b3c6d);
  mix = Math.imul(mix ^ (mix >>> 12), 0x297a2d39);
  return ((mix ^ (mix >>> 15)) >>> 0) / 2 ** 32;
};

export { noiseAt };
