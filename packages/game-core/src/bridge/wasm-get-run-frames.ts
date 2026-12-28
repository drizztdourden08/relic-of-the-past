/* @layer bridge-wasm @kind logic */
import { numberCall } from './wasm-call';

const wasmGetRunFrames = (): number => numberCall('WasmGetRunFrames', 0);

export { wasmGetRunFrames };
