/* @layer shared-config @kind logic */
import { BINARY_KIND, BYTES_PER_PIXEL, HEADER_AT } from './binary-header.constants';
import type { FrameHeader } from './binary-header.type';

const writeFrameHeader = (target: DataView, { format, sequence, width, height, time }: FrameHeader): void => {
  target.setUint8(HEADER_AT.kind, BINARY_KIND.frame);
  target.setUint8(HEADER_AT.format, format);
  target.setUint32(HEADER_AT.sequence, sequence >>> 0, true);
  target.setUint16(HEADER_AT.width, width, true);
  target.setUint16(HEADER_AT.height, height, true);
  target.setUint32(HEADER_AT.bodyBytes, width * height * BYTES_PER_PIXEL, true);
  target.setFloat64(HEADER_AT.time, time, true);
};

export { writeFrameHeader };
