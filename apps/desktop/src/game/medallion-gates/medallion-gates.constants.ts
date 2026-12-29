/* @layer bridge-wasm @kind constants */
import type { MedallionAsked } from '@rotp/randomizer';

const ASKS_ORIGINAL = 0;

const ASKS: Readonly<Record<MedallionAsked, number>> = {
  'item-016': 1,
  'item-017': 2,
  'item-018': 3,
  open: 4,
};

export { ASKS, ASKS_ORIGINAL };
