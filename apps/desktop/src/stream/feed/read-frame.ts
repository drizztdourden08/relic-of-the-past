/* @layer renderer-app @kind logic */
import { BINARY_HEADER_BYTES, BYTES_PER_PIXEL, FRAME_FORMAT, readFrameHeader } from '@rotp/stream-views';
import type { FrameShot } from '../stream.type';
import { inflate } from './inflate';

const readFrame = async (packet: ArrayBuffer): Promise<FrameShot | null> => {
  const header = readFrameHeader(new DataView(packet));
  if (!header) return null;
  const { format, width, height, sequence } = header;
  const body = new Uint8Array(packet, BINARY_HEADER_BYTES);
  const bytes = format === FRAME_FORMAT.deflate ? await inflate(body) : body;
  if (bytes.byteLength !== width * height * BYTES_PER_PIXEL) return null;
  return { width, height, sequence, pixels: new Uint8ClampedArray(bytes.buffer, bytes.byteOffset, bytes.byteLength) };
};

export { readFrame };
