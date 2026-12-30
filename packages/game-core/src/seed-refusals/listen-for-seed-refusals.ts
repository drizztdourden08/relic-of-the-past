/* @layer bridge-wasm @kind logic */
import { SEED_TABLES } from './seed-refusals.constants';
import type { SeedTable } from './seed-refusals.type';

const listenForSeedRefusals = (onRefused: (table: SeedTable) => void): (() => void) => {
  Object.assign(window, {
    __onSeedTableRefused: (index: number): void => {
      const table = SEED_TABLES[index];
      if (table !== undefined) onRefused(table);
    },
  });
  return () => { Object.assign(window, { __onSeedTableRefused: null }); };
};

export { listenForSeedRefusals };
