/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '../../types';

const pushBytes = (mod: EmscriptenModule, exportName: string, bytes: Uint8Array, id?: number): boolean => {
  const ptr = mod.ccall('malloc', 'number', ['number'], [bytes.length]);
  if (ptr === 0) return false;
  mod.HEAPU8.set(bytes, ptr);
  const args = id === undefined ? [ptr, bytes.length] : [id, ptr, bytes.length];
  const taken = mod.ccall(exportName, 'number', args.map(() => 'number'), args);
  mod.ccall('free', null, ['number'], [ptr]);
  return taken === 1;
};

export { pushBytes };
