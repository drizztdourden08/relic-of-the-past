/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from '../dev-tools/core-number-call';
import type { DevCore } from '../dev-tools/dev-tools.type';
import { COVER_HEAD } from './path-view.constants';
import type { PathCover } from './path-view.type';

const readPathCover = (core: DevCore): PathCover | null => {
  const base = coreNumberCall(core, 'WasmPathCover');
  if (base <= 0) return null;
  const side = (core.HEAPU8[base] ?? 0) | ((core.HEAPU8[base + 1] ?? 0) << 8);
  return { side, bytes: core.HEAPU8.slice(base + COVER_HEAD, base + COVER_HEAD + side * side) };
};

export { readPathCover };
