/* @layer bridge-wasm @kind logic */
import { BYTE_BITS } from './dungeon-notices.constants';

const wordAt = (byteAt: (offset: number) => number, offset: number): number =>
  byteAt(offset) | (byteAt(offset + 1) << BYTE_BITS);

export { wordAt };
