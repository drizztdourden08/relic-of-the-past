/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from './core-number-call';
import { MEMORY_ADVICE, MEMORY_RANGE_CAP, MEMORY_SPACE_INDEX } from './dev-tools.constants';
import type { DevCore, MemorySpace } from './dev-tools.type';

type Width = 1 | 2;

const refused = (code: number): never => {
  throw new Error(MEMORY_ADVICE[code] ?? `memory call refused with code ${code}`);
};

/**
 * Bounded access to the game's memory through the core's own checks. `ram` is the work
 * RAM (0x00000-0x1FFFF); `save` is the save block of the file in play (0x000-0x4FF).
 * A refused call throws with what to change. Takes the core module, so it runs headless.
 */
const devMemory = {
  read: (core: DevCore, space: MemorySpace, address: number, width: Width = 1): number => {
    const value = coreNumberCall(core, 'WasmDevMemRead', MEMORY_SPACE_INDEX[space], address, width);
    return value < 0 ? refused(value) : value;
  },

  write: (core: DevCore, space: MemorySpace, address: number, value: number, width: Width = 1): void => {
    const code = coreNumberCall(core, 'WasmDevMemWrite', MEMORY_SPACE_INDEX[space], address, width, value);
    if (code < 0) refused(code);
  },

  readRange: (core: DevCore, space: MemorySpace, address: number, length: number): Uint8Array => {
    const copied = coreNumberCall(core, 'WasmDevMemReadRange', MEMORY_SPACE_INDEX[space], address, length);
    if (copied < 0) refused(copied);
    const ptr = coreNumberCall(core, 'WasmDevMemBuffer');
    return core.HEAPU8.slice(ptr, ptr + copied);
  },

  writeRange: (core: DevCore, space: MemorySpace, address: number, bytes: ArrayLike<number>): void => {
    const ptr = coreNumberCall(core, 'WasmDevMemBuffer');
    if (!ptr) refused(-1);
    if (bytes.length < 1 || bytes.length > MEMORY_RANGE_CAP) refused(-3);
    core.HEAPU8.set(Uint8Array.from(bytes), ptr);
    const code = coreNumberCall(core, 'WasmDevMemWriteRange', MEMORY_SPACE_INDEX[space], address, bytes.length);
    if (code < 0) refused(code);
  },
};

export { devMemory };
