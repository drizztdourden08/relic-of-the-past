/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from '../dev-tools/core-number-call';
import type { DevCore } from '../dev-tools/dev-tools.type';
import { SAVE_BYTES } from './path-view.constants';

const readPathSave = (core: DevCore): Uint8Array | null => {
  const base = coreNumberCall(core, 'WasmPathSave');
  return base > 0 ? core.HEAPU8.slice(base, base + SAVE_BYTES) : null;
};

export { readPathSave };
