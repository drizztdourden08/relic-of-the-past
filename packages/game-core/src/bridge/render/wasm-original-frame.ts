/* @layer bridge-wasm @kind logic */
import { callPtr } from '../wasm-call';
import type { CallArgs } from '../wasm-call/wasm-call.type';
import { RGBA_BYTES } from './render.constants';
import type { StreamPicture } from './stream-frame.type';

const wasmOriginalFrame = ({ width, height, serial }: StreamPicture, isClean = false): StreamPicture | null => {
  const pitch = width * RGBA_BYTES;
  const call = { argTypes: ['number'], args: [isClean ? 1 : 0] } satisfies CallArgs;
  return callPtr('WasmRenderOriginalFrame', ({ HEAPU8 }, ptr) => ({ data: HEAPU8.subarray(ptr, ptr + pitch * height), pitch, width, height, serial }), call);
};

export { wasmOriginalFrame };
