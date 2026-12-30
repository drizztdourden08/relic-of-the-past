/* @layer bridge-wasm @kind logic */
import { FEATURE_FLAGS_3 } from '../live-settings-flags/live-settings-flags.constants';
import { coreNumberCall } from './core-number-call';
import { NAVIGATION_GATE_WORD } from './dev-tools.constants';
import type { DevCore } from './dev-tools.type';

const devGates = {
  navigationData: (core: DevCore): boolean =>
    (coreNumberCall(core, 'WasmGetEffectiveGateWord', NAVIGATION_GATE_WORD) & FEATURE_FLAGS_3.navigationQueries) !== 0
    || coreNumberCall(core, 'WasmGetOpenWorld') !== 0,

  appMenu: (core: DevCore): boolean => coreNumberCall(core, 'WasmHostMenuIsHolding') !== 0,
};

export { devGates };
