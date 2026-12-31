/* @layer bridge-wasm @kind logic */
import { ROTP_AP_IDS, getApReceivedIndex } from '@rotp/randomizer';
import type { ItemKey } from '@rotp/randomizer';
import type { ApNetworkItem } from '@drizztdourden08/brock-randomizer/archipelago';
import { serverGiftsState } from './server-gifts-state';

const giftItemsInSave = (isCounted: (gift: ApNetworkItem) => boolean): ItemKey[] => serverGiftsState.items
  .slice(0, getApReceivedIndex() ?? 0)
  .filter((gift) => (gift.player !== serverGiftsState.slot || gift.location < 0) && isCounted(gift))
  .flatMap(({ item }) => ROTP_AP_IDS.itemKeyOf(item) ?? []);

export { giftItemsInSave };
