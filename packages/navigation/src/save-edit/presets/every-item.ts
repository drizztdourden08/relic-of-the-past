/* @layer bridge-wasm @kind logic */
import { grantItem } from './grant-item';
import { itemGrants } from './item-grants';
import type { Loadout } from './preset.type';

const everyItem: Loadout = (scratch) => {
  for (const itemId of itemGrants().keys()) grantItem(scratch, itemId);
};

export { everyItem };
