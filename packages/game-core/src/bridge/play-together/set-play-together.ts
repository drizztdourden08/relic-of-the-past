/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';

/** Opens or closes the drawing of other players. Closed, the core reads nothing and forgets everybody. */
const wasmSetPlayTogether = (isOn: boolean): void => voidCall('WasmSetPlayTogether', { argTypes: ['number'], args: [isOn ? 1 : 0] });

export { wasmSetPlayTogether };
