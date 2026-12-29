/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';
import { openWorldBits } from './open-world-bits';
import type { OpenWorldSwitch } from './open-world.type';

const wasmSetOpenWorld = (switches: readonly OpenWorldSwitch[]): void =>
  voidCall('WasmSetOpenWorld', { argTypes: ['number'], args: [openWorldBits(switches)] });

export { wasmSetOpenWorld };
