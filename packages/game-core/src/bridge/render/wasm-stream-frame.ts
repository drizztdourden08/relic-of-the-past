/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { STREAM_FRAME_AT, STREAM_FRAME_INFO_BYTES } from './stream-frame.constants';
import type { StreamFrame } from './stream-frame.type';

const wasmStreamFrame = (): StreamFrame | null =>
  callPtr('WasmStreamFrameInfo', (mod, ptr) => {
    const heap = mod.HEAPU8;
    const info = new DataView(heap.buffer, heap.byteOffset + ptr, STREAM_FRAME_INFO_BYTES);
    const field = (at: number): number => info.getUint32(at, true);
    const pixels = field(STREAM_FRAME_AT.pixels);
    const pitch = field(STREAM_FRAME_AT.pitch);
    const height = field(STREAM_FRAME_AT.height);
    const serial = field(STREAM_FRAME_AT.serial);
    if (!pixels || !serial) return null;
    return {
      data: heap.subarray(pixels, pixels + pitch * height),
      pitch,
      width: field(STREAM_FRAME_AT.width),
      height,
      serial,
      inputs: field(STREAM_FRAME_AT.inputs),
      song: field(STREAM_FRAME_AT.song),
    };
  });

export { wasmStreamFrame };
