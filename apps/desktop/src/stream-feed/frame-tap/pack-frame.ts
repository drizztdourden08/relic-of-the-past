/* @layer renderer-lib @kind logic */
import { BINARY_HEADER_BYTES, BYTES_PER_PIXEL, FRAME_FORMAT, writeFrameHeader } from '@rotp/stream-views';
import type { PictureKind } from '@rotp/stream-views';
import type { StreamPicture } from '@rotp/game-core';

const packFrame = (kind: PictureKind, { data, pitch, width, height, serial }: StreamPicture, time: number): ArrayBuffer => {
  const rowBytes = width * BYTES_PER_PIXEL;
  const packet = new ArrayBuffer(BINARY_HEADER_BYTES + rowBytes * height);
  writeFrameHeader(new DataView(packet), { kind, format: FRAME_FORMAT.raw, sequence: serial, width, height, time });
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
