/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from './core-number-call';
import type { DevCore } from './dev-tools.type';

const readNinthLanding = (core: DevCore): boolean => coreNumberCall(core, 'WasmNinthLandingOffered') !== 0;

export { readNinthLanding };
