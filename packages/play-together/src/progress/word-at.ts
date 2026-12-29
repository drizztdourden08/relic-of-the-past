/* @layer shared-together @kind logic */
const wordAt = (block: Uint8Array, at: number): number => (block[at] ?? 0) | ((block[at + 1] ?? 0) << 8);

export { wordAt };
