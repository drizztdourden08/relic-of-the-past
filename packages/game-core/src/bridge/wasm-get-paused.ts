/* @layer bridge-wasm @kind logic */
import { numberCall } from './wasm-call';

const wasmGetPaused = (): boolean => numberCall('WasmGetPaused', 0) !== 0;

export { wasmGetPaused };
