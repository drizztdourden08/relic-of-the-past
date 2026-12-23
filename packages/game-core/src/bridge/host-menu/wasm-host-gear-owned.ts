/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';

const wasmHostGearOwned = (kind: number): number =>
  numberCall('WasmHostGearOwned', 0, { argTypes: ['number'], args: [kind] });

export { wasmHostGearOwned };
