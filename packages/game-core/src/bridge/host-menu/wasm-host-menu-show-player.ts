/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';

const wasmHostMenuShowPlayer = (on: boolean): void =>
  voidCall('WasmHostMenuShowPlayer', { argTypes: ['number'], args: [on ? 1 : 0] });

export { wasmHostMenuShowPlayer };
