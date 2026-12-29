/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from '../dev-tools/core-number-call';
import type { DevCore } from '../dev-tools/dev-tools.type';
import { HUD_MASK } from '../path-ribbon/path-ribbon.constants';

const readPathHud = (core: DevCore): Uint8Array | null => {
  const base = coreNumberCall(core, 'WasmPathHud');
  return base > 0 ? core.HEAPU8.slice(base, base + HUD_MASK.width * HUD_MASK.height) : null;
};

export { readPathHud };
