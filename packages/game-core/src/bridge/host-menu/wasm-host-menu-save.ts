/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';

const wasmHostMenuSave = (): boolean => numberCall('WasmHostMenuSave', 0) !== 0;

export { wasmHostMenuSave };
