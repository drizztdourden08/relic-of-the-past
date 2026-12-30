/* @layer bridge-wasm @kind logic */
import type { SeedEntrances } from '@rotp/randomizer';
import { knownEntrancesOf } from './known-entrances-of';

const createEntrancesNow = () => {
  let entrances: SeedEntrances = [];
  return {
    set: (next: SeedEntrances | undefined): void => { entrances = next ?? []; },
    known: (): SeedEntrances => knownEntrancesOf(entrances),
  };
};

const entrancesNow = createEntrancesNow();

export { entrancesNow };
