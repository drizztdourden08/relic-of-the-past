/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';

const wasmMapSetSwordGoal = (on: boolean): void => voidCall('WasmMapSetSwordGoal', { argTypes: ['number'], args: [on ? 1 : 0] });

export { wasmMapSetSwordGoal };
