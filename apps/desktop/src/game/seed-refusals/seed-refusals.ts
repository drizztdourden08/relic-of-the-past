/* @layer bridge-wasm @kind logic */
import { listenForSeedRefusals } from '@rotp/game-core';
import type { SeedPart } from '@rotp/game-core';

const refused = new Set<SeedPart>();
const watching: { stop: (() => void) | null } = { stop: null };

const seedRefusals = {
  begin: (): void => {
    refused.clear();
    watching.stop?.();
    watching.stop = listenForSeedRefusals((table) => refused.add(table));
  },
  note: (table: SeedPart): void => { refused.add(table); },
  end: (): readonly SeedPart[] => {
    watching.stop?.();
    watching.stop = null;
    return [...refused];
  },
};

export { seedRefusals };
