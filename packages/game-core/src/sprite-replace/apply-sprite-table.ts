/* @layer bridge-wasm @kind logic */
import { pushBytes } from '../bridge/wasm-call';
import type { EmscriptenModule } from '../types';
import { clearSpriteTable } from './clear-sprite-table';
import { encodeSpriteTable } from './encode-sprite-table';
import type { SpriteTable, SpriteTableProblem } from './sprite-replace.type';
import { spriteTableProblem } from './sprite-table-problem';

const applySpriteTable = (mod: EmscriptenModule, table: SpriteTable): SpriteTableProblem | null => {
  clearSpriteTable(mod);
  if (table.casts.length === 0) return null;
  const problem = spriteTableProblem(table);
  if (problem !== null) return problem;
  return pushBytes(mod, 'WasmSetSpriteReplaceTable', encodeSpriteTable(table)) ? null : 'refused';
};

export { applySpriteTable };
