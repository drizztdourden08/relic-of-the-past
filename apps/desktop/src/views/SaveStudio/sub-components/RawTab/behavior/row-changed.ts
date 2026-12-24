/* @layer renderer-components @kind logic */
import { BYTE_MAX } from '../RawTab.constants';
import type { RawBlocks, RawRow } from '../RawTab.type';

const rowChanged = ({ offset, width, field }: RawRow, { block, base }: RawBlocks): boolean => {
  const mask = field?.mask ?? BYTE_MAX;
  return Array.from({ length: width }, (_, byte) => offset + byte)
    .some((at) => (((block[at] ?? 0) ^ (base[at] ?? 0)) & mask) !== 0);
};

export { rowChanged };
