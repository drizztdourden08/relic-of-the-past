/* @layer bridge-wasm @kind logic */
import type { DevCore } from '../dev-tools/dev-tools.type';

const pathHasSprite = (core: DevCore, type: number): boolean => core.ccall('WasmPathHasSprite', 'number', ['number'], [type]) === 1;

export { pathHasSprite };
