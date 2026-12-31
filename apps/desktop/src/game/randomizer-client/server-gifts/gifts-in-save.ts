/* @layer bridge-wasm @kind logic */
import type { ItemKey } from '@rotp/randomizer';
import { giftItemsInSave } from './gift-items-in-save';

const giftsInSave = (): ItemKey[] => giftItemsInSave(() => true);

export { giftsInSave };
