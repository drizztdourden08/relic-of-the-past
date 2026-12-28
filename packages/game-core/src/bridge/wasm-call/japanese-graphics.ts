/* @layer bridge-wasm @kind logic */
import type { ScreenTable } from '@rotp/asset-extraction';
import type { EmscriptenModule } from '../../types';
import { pushBytes } from './push-bytes';

const pushOne = (mod: EmscriptenModule, { id, bytes }: ScreenTable): boolean => pushBytes(mod, 'WasmSetJapaneseGraphic', bytes, id);

const pushJapaneseGraphics = (mod: EmscriptenModule, tables: readonly ScreenTable[]): number[] => {
  mod.ccall('WasmClearJapaneseGraphics', null, [], []);
  return tables.filter((table) => table.bytes.length > 0 && !pushOne(mod, table)).map((table) => table.id);
};

export { pushJapaneseGraphics };
