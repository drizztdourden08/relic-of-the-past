/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '../types';
import { clearSpriteTable } from './clear-sprite-table';
import { encodeSpriteTable } from './encode-sprite-table';
import type { SpriteTable, SpriteTableProblem } from './sprite-replace.type';
import { spriteTableProblem } from './sprite-table-problem';

const pushBytes = (mod: EmscriptenModule, bytes: Uint8Array): boolean => {
  const ptr = mod.ccall('malloc', 'number', ['number'], [bytes.length]);
  if (ptr === 0) return false;
  mod.HEAPU8.set(bytes, ptr);
  const taken = mod.ccall('WasmSetSpriteReplaceTable', 'number', ['number', 'number'], [ptr, bytes.length]);
  mod.ccall('free', null, ['number'], [ptr]);
  return taken === 1;
};

const applySpriteTable = (mod: EmscriptenModule, table: SpriteTable): SpriteTableProblem | null => {
  clearSpriteTable(mod);
  if (table.casts.length === 0) return null;
  const problem = spriteTableProblem(table);
  if (problem !== null) return problem;
  return pushBytes(mod, encodeSpriteTable(table)) ? null : 'refused';
};

export { applySpriteTable };
