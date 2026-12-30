/* @layer bridge-wasm @kind logic */
import { listenForSeedRefusals } from '@rotp/game-core';
import type { SeedTable } from '@rotp/game-core';

const refused = new Set<SeedTable>();
const watching: { stop: (() => void) | null } = { stop: null };

const seedRefusals = {
  begin: (): void => {
    refused.clear();
    watching.stop?.();
    watching.stop = listenForSeedRefusals((table) => refused.add(table));
  },
  note: (table: SeedTable): void => { refused.add(table); },
  end: (): readonly SeedTable[] => {
    watching.stop?.();
    watching.stop = null;
    return [...refused];
  },
};

export { seedRefusals };
