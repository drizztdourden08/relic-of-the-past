/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import { RGBA_BYTES } from './render.constants';
import type { StreamPicture } from './stream-frame.type';

const wasmStreamBareFrame = (drawn: StreamPicture): StreamPicture => {
  const { width, height, serial } = drawn;
  const pitch = width * RGBA_BYTES;
  const data = callPtr('WasmRenderBareFrame', ({ HEAPU8 }, ptr) => HEAPU8.subarray(ptr, ptr + pitch * height));
  return data === null ? drawn : { data, pitch, width, height, serial };
};

export { wasmStreamBareFrame };
