/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from '../dev-tools/core-number-call';
import type { DevCore } from '../dev-tools/dev-tools.type';
import type { PathCameFrom } from './path-view.type';

const readPathCameFrom = (core: DevCore): PathCameFrom | null => {
  const base = coreNumberCall(core, 'WasmPathCameFrom');
  if (base <= 0) return null;
  const word = (at: number): number => (core.HEAPU8[base + at] ?? 0) | ((core.HEAPU8[base + at + 1] ?? 0) << 8);
  return { area: word(0), x: word(2), y: word(4) };
};

export { readPathCameFrom };
