/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';
import { WINDOW_BYTE, WINDOW_ON } from './render.constants';
import type { PictureWindow } from './render.type';

const wasmGetHandheldWindow = (): PictureWindow | null => {
  const packed = numberCall('WasmGetHandheldWindow', 0);
  return (packed & WINDOW_ON) === 0 ? null : { x: packed & WINDOW_BYTE, y: (packed >> 8) & WINDOW_BYTE };
};

export { wasmGetHandheldWindow };
