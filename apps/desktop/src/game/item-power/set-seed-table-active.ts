/* @layer bridge-wasm @kind logic */
import { itemPowerState } from '@rotp/game-core';
import type { SeedTable } from '@rotp/game-core';
import { pushItemPowerWord } from './push-item-power-word';

const setSeedTableActive = (table: SeedTable, on: boolean): void => {
  const { seedTables } = itemPowerState;
  if (seedTables.has(table) === on) return;
  if (on) seedTables.add(table);
  else seedTables.delete(table);
  pushItemPowerWord();
};

export { setSeedTableActive };
