/* @layer renderer-app @kind logic */
import { BINARY_HEADER_BYTES, BINARY_KIND, BYTES_PER_PIXEL, FRAME_FORMAT, readFrameHeader } from '@rotp/stream-views';
import type { FrameShot } from '../stream.type';
import { inflate } from './inflate';
import { toCanvasOrder } from './to-canvas-order';

const readFrame = async (packet: ArrayBuffer): Promise<FrameShot | null> => {
  const header = readFrameHeader(new DataView(packet));
  if (!header) return null;
  const { kind, format, width, height, sequence } = header;
  const body = new Uint8Array(packet, BINARY_HEADER_BYTES);
  const bytes = format === FRAME_FORMAT.deflate ? await inflate(body) : body;
  if (bytes.byteLength !== width * height * BYTES_PER_PIXEL) return null;
  const pixels = kind === BINARY_KIND.clean ? new Uint8ClampedArray(bytes.buffer, bytes.byteOffset, bytes.byteLength) : toCanvasOrder(bytes);
  return { kind, width, height, sequence, pixels };
};

export { readFrame };
