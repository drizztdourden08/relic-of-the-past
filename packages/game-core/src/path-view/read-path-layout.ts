/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from '../dev-tools/core-number-call';
import type { DevCore } from '../dev-tools/dev-tools.type';

const readPathLayout = (core: DevCore): string | null => {
  const base = coreNumberCall(core, 'WasmPathLayout');
  if (base <= 0) return null;
  const word = (at: number): number => (core.HEAPU8[base + at * 2] ?? 0) | ((core.HEAPU8[base + at * 2 + 1] ?? 0) << 8);
  const blocks = Array.from({ length: word(1) }, (_block, at) => word(at + 2)).sort((a, b) => a - b);
  return `${blocks.join(',')}|${word(0)}`;
};

export { readPathLayout };
