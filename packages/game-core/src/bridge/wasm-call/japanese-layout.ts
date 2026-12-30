/* @layer bridge-wasm @kind logic */
import type { ScreenTable } from '@rotp/asset-extraction';
import { cTableIdOf } from '../../language-screens/c-table-id';
import type { EmscriptenModule, JapaneseLayoutBanks } from '../../types';
import { pushBytes } from './push-bytes';
import { ENGLISH_BANK, SET_BANK } from './japanese-layout.constants';

const pushBank = (mod: EmscriptenModule, tables: readonly ScreenTable[], bank: number): number[] => tables
  .filter(({ id, bytes }) => {
    const table = cTableIdOf(id);
    return table === null || !pushBytes(mod, 'WasmSetJapaneseLayoutTable', bytes, { table, tail: bank });
  })
  .map(({ id }) => id);

const pushJapaneseLayout = (mod: EmscriptenModule, { set, english }: JapaneseLayoutBanks): number[] => {
  mod.ccall('WasmClearJapaneseLayout', null, [], []);
  return [...pushBank(mod, set, SET_BANK), ...pushBank(mod, english, ENGLISH_BANK)];
};

export { pushJapaneseLayout };
