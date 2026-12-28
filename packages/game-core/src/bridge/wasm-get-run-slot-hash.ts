/* @layer bridge-wasm @kind logic */
import { numberCall } from './wasm-call';

const wasmGetRunSlotHash = (): number => numberCall('WasmGetRunSlotHash', 0) >>> 0;

export { wasmGetRunSlotHash };
