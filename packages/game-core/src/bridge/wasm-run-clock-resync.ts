/* @layer bridge-wasm @kind logic */
import { voidCall } from './wasm-call';

const wasmRunClockResync = (): void => voidCall('WasmRunClockResync');

export { wasmRunClockResync };
