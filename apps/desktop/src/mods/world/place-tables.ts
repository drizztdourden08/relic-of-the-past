/* @layer renderer-app @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import { packTables } from '@rotp/mods';
import { heldTableRows } from './held-table-rows';
import type { ModWorld } from './mod-world.type';

const placeTables = (module: EmscriptenModule, { mods, isSeed }: Pick<ModWorld, 'mods' | 'isSeed'>): void => {
  const { answers, enemies } = packTables(isSeed ? [] : mods.map(({ tables }) => tables));
  const key = `${answers.join()}|${enemies.join()}`, known = heldTableRows.module === module ? heldTableRows.key : '|';
  Object.assign(heldTableRows, { module, key });
  if (key === known) return;
  module.ccall('WasmSetModAnswers', 'number', ['array', 'number'], [answers, answers.length]);
  module.ccall('WasmSetModEnemies', 'number', ['array', 'number'], [enemies, enemies.length]);
};

export { placeTables };
