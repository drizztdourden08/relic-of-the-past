/* @layer shared-config @kind logic */
import { BINARY_HEADER_BYTES, FRAME_FORMAT, HEADER_AT, PICTURE_KINDS } from './binary-header.constants';
import type { FrameFormat, FrameHeader, PictureKind } from './binary-header.type';

const readFrameHeader = (source: DataView): FrameHeader | null => {
  if (source.byteLength < BINARY_HEADER_BYTES) return null;
  const kind = source.getUint8(HEADER_AT.kind);
  if (!PICTURE_KINDS.includes(kind)) return null;
  const format = source.getUint8(HEADER_AT.format);
  if (format !== FRAME_FORMAT.raw && format !== FRAME_FORMAT.deflate) return null;
  return {
    kind: kind as PictureKind,
    format: format as FrameFormat,
    sequence: source.getUint32(HEADER_AT.sequence, true),
    width: source.getUint16(HEADER_AT.width, true),
    height: source.getUint16(HEADER_AT.height, true),
    time: source.getFloat64(HEADER_AT.time, true),
  };
};

export { readFrameHeader };
