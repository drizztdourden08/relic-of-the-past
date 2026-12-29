/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '../../types';
import type { TableAddress } from './push-bytes.type';

const pushBytes = (mod: EmscriptenModule, exportName: string, bytes: Uint8Array, id?: number | TableAddress): boolean => {
  const ptr = mod.ccall('malloc', 'number', ['number'], [bytes.length]);
  if (ptr === 0) return false;
  mod.HEAPU8.set(bytes, ptr);
  const { table, tail } = typeof id === 'object' ? id : { table: id, tail: undefined };
  const args = [table, ptr, bytes.length, tail].filter((arg) => arg !== undefined);
  const taken = mod.ccall(exportName, 'number', args.map(() => 'number'), args);
  mod.ccall('free', null, ['number'], [ptr]);
  return taken === 1;
};

export { pushBytes };
