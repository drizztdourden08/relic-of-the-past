/* @layer bridge-wasm @kind logic */
import type { DevCore } from '../dev-tools/dev-tools.type';
import { hasCoreExport } from '../has-core-export';

const setPathView = (core: DevCore, isOn: boolean): void => {
  if (hasCoreExport('WasmSetPathView')) core.ccall('WasmSetPathView', null, ['number'], [isOn ? 1 : 0]);
};

export { setPathView };
