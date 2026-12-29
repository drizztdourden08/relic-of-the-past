/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';

const wasmHostBirdSetWanted = (on: boolean): void =>
  voidCall('WasmHostBirdSetWanted', { argTypes: ['number'], args: [on ? 1 : 0] });

export { wasmHostBirdSetWanted };
