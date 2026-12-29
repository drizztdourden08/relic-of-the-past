/* @layer shared-game @kind constants */
import { itemKeyName } from '../../display-names/item-key-name';
import { ITEM } from '../../item-ids';

/** The items a game may ask to see. Each one is in every seed, and none of them is ever lost. */
const SHOWN_ITEMS: readonly string[] = [
  ITEM.hookshot, ITEM.fireRod, ITEM.iceRod, ITEM.lamp, ITEM.hammer, ITEM.bugCatchingNet, ITEM.bookOfMudora, ITEM.caneOfSomaria, ITEM.cape,
].map(itemKeyName);

export { SHOWN_ITEMS };
