/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';

const wasmHostBirdAsked = (): boolean => numberCall('WasmHostBirdAsked', 0) !== 0;

export { wasmHostBirdAsked };
