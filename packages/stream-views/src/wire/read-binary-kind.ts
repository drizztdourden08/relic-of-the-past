/* @layer shared-config @kind logic */
import { BINARY_HEADER_BYTES, BINARY_KIND, HEADER_AT, PICTURE_KINDS } from './binary-header.constants';
import type { BinaryKind } from './binary-header.type';

const readBinaryKind = (source: DataView): BinaryKind | null => {
  if (source.byteLength < BINARY_HEADER_BYTES) return null;
  const kind = source.getUint8(HEADER_AT.kind);
  return PICTURE_KINDS.includes(kind) || kind === BINARY_KIND.audio ? (kind as BinaryKind) : null;
};

export { readBinaryKind };
