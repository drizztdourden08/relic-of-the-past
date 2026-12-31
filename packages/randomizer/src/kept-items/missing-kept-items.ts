/* @layer shared-game @kind logic */
import type { ItemKey } from '../world/item-ids';
import type { KeptHoldings, OwedItems } from './kept-items.type';
import { missingBottles } from './missing-bottles';
import { missingHearts } from './missing-hearts';
import { missingRungs } from './missing-rungs';
import { missingSingles } from './missing-singles';

const missingKeptItems = (owed: OwedItems, held: KeptHoldings): ItemKey[] => [
  ...missingSingles(owed, held), ...missingRungs(owed, held), ...missingBottles(owed, held), ...missingHearts(owed, held),
];

export { missingKeptItems };
