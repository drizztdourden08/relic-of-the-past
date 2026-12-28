/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';
import { RGBA_BYTES } from './render.constants';
import { wasmRenderCleanFrame } from './wasm-render-clean-frame';
import type { StreamPicture } from './stream-frame.type';

const wasmStreamCleanFrame = (): StreamPicture | null => {
  const frame = wasmRenderCleanFrame();
  if (frame === null) return null;
  return { ...frame, pitch: frame.width * RGBA_BYTES, serial: numberCall('WasmGetCleanFrameSerial', 0) };
};

export { wasmStreamCleanFrame };
