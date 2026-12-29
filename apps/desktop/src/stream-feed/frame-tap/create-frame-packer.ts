/* @layer renderer-lib @kind logic */
import { BINARY_HEADER_BYTES, BYTES_PER_PIXEL, FRAME_FORMAT, writeFrameHeader } from '@rotp/stream-views';
import type { PictureKind } from '@rotp/stream-views';
import type { StreamPicture } from '@rotp/game-core';

const createFramePacker = () => {
  const held = new Map<PictureKind, ArrayBuffer>();

  const packetOf = (kind: PictureKind, bytes: number): ArrayBuffer => {
    const last = held.get(kind);
    if (last?.byteLength === bytes) return last;
    const packet = new ArrayBuffer(bytes);
    held.set(kind, packet);
    return packet;
  };

  return (kind: PictureKind, { data, pitch, width, height, serial }: StreamPicture, time: number): ArrayBuffer => {
    const rowBytes = width * BYTES_PER_PIXEL;
    const packet = packetOf(kind, BINARY_HEADER_BYTES + rowBytes * height);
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
};

export { createFramePacker };
