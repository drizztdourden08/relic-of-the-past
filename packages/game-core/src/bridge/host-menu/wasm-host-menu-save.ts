/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';

const wasmHostMenuSave = (): void => voidCall('WasmHostMenuSave');

export { wasmHostMenuSave };
