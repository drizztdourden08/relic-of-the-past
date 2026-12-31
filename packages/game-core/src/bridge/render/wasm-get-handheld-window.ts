/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';
import { WINDOW_ON, WINDOW_PLACE, WINDOW_PLACE_BITS, WINDOW_ZERO } from './render.constants';
import type { PictureWindow } from './render.type';

const placeOf = (bits: number): number => (bits & WINDOW_PLACE) - WINDOW_ZERO;

const wasmGetHandheldWindow = (): PictureWindow | null => {
  const packed = numberCall('WasmGetHandheldWindow', 0);
  return (packed & WINDOW_ON) === 0 ? null : { x: placeOf(packed), y: placeOf(packed >> WINDOW_PLACE_BITS) };
};

export { wasmGetHandheldWindow };
