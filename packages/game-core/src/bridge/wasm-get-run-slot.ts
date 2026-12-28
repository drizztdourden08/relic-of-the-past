/* @layer bridge-wasm @kind logic */
import { numberCall } from './wasm-call';

const wasmGetRunSlot = (): number => numberCall('WasmGetRunSlot', -1);

export { wasmGetRunSlot };
