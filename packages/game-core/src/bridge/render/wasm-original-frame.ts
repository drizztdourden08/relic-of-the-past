/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { RGBA_BYTES } from './render.constants';
import type { StreamPicture } from './stream-frame.type';

const wasmOriginalFrame = ({ width, height, serial }: StreamPicture): StreamPicture | null => {
  const pitch = width * RGBA_BYTES;
  return callPtr('WasmRenderOriginalFrame', ({ HEAPU8 }, ptr) => ({ data: HEAPU8.subarray(ptr, ptr + pitch * height), pitch, width, height, serial }));
};

export { wasmOriginalFrame };
