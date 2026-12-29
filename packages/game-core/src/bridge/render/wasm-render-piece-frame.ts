/* @layer bridge-wasm @kind logic */
import { callPtr, numberCall } from '../wasm-call';
import { RGBA_BYTES } from './render.constants';
import type { StreamPicture } from './stream-frame.type';

const wasmRenderPieceFrame = (): Omit<StreamPicture, 'serial'> | null => {
  const width = numberCall('WasmGetPieceFrameWidth', 0);
  const height = numberCall('WasmGetPieceFrameHeight', 0);
  const pitch = width * RGBA_BYTES;
  const data = callPtr('WasmRenderPieceFrame', ({ HEAPU8 }, ptr) => HEAPU8.subarray(ptr, ptr + pitch * height));
  return data === null ? null : { data, pitch, width, height };
};

export { wasmRenderPieceFrame };
