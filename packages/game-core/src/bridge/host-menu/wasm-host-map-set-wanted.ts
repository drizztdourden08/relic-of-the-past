/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';

const wasmHostMapSetWanted = (on: boolean): void =>
  voidCall('WasmHostMapSetWanted', { argTypes: ['number'], args: [on ? 1 : 0] });

export { wasmHostMapSetWanted };
