/* @layer shared-storage @kind constants */
const POLYNOMIAL = 0xedb88320;

const BITS = 8;

const TABLE = Uint32Array.from({ length: 256 }, (_, value) => {
  let rest = value;
  for (let bit = 0; bit < BITS; bit += 1) rest = rest & 1 ? (rest >>> 1) ^ POLYNOMIAL : rest >>> 1;
  return rest >>> 0;
});

export { BITS, TABLE };
