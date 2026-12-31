/* @layer bridge-wasm @kind logic */
import type { ItemKey } from '@rotp/randomizer';
import { giftItemsInSave } from './gift-items-in-save';
import { START_ITEM_LOCATION } from './server-gifts.constants';

const giftsAfterStart = (): ItemKey[] => giftItemsInSave(({ location }) => location !== START_ITEM_LOCATION);

export { giftsAfterStart };
