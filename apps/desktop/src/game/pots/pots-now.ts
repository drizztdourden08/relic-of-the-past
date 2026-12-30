/* @layer bridge-wasm @kind logic */
import { potSpotsOf } from '@rotp/randomizer';
import type { CheckSpot, SeedPots } from '@rotp/randomizer';

const createPotsNow = () => {
  let pots: SeedPots | undefined;
  return {
    set: (next: SeedPots | undefined): void => { pots = next; },
    spots: (): Readonly<Record<string, CheckSpot>> => potSpotsOf(pots),
  };
};

const potsNow = createPotsNow();

export { potsNow };
