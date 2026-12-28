/* @layer bridge-wasm @kind logic */
import { ROTP_AP_IDS, getApReceivedIndex } from '@rotp/randomizer';
import type { ItemKey } from '@rotp/randomizer';
import { serverGiftsState } from './server-gifts-state';

const giftsInSave = (): ItemKey[] => serverGiftsState.items
  .slice(0, getApReceivedIndex() ?? 0)
  .filter(({ player, location }) => player !== serverGiftsState.slot || location < 0)
  .flatMap(({ item }) => ROTP_AP_IDS.itemKeyOf(item) ?? []);

export { giftsInSave };
