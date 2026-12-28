/* @layer renderer-lib @kind logic */
import { BINARY_HEADER_BYTES, BYTES_PER_PIXEL, FRAME_FORMAT, writeFrameHeader } from '@rotp/stream-views';
import type { StreamFrame } from '@rotp/game-core';

const packFrame = ({ data, pitch, width, height, serial }: StreamFrame, time: number): ArrayBuffer => {
  const rowBytes = width * BYTES_PER_PIXEL;
  const packet = new ArrayBuffer(BINARY_HEADER_BYTES + rowBytes * height);
  writeFrameHeader(new DataView(packet), { format: FRAME_FORMAT.raw, sequence: serial, width, height, time });
  const body = new Uint8Array(packet, BINARY_HEADER_BYTES);
  if (pitch === rowBytes) {
    body.set(data.subarray(0, rowBytes * height));
    return packet;
  }
  for (let row = 0; row < height; row += 1) {
    body.set(data.subarray(row * pitch, row * pitch + rowBytes), row * rowBytes);
  }
  return packet;
};

export { packFrame };
