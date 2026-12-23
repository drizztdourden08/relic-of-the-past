/* @layer renderer-components @kind logic */

/** The mask of every bit of a value that wide, the highest first. */
const bitMasks = (bits: number): number[] => Array.from({ length: bits }, (_, index) => 2 ** (bits - 1 - index));

export { bitMasks };
