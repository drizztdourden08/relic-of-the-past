/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { itemKeyOfName, vanillaItemLabelOf } from '@rotp/randomizer';
import { itemKeyText } from '../record-text/item-key-text';
import { itemName } from '../record-text/item-name';

const vanillaItemText = (check: CheckRecord): string => {
  const id = check.vanillaItemIds[0];
  const name = vanillaItemLabelOf(check);
  return id ? itemName({ id, name }) : itemKeyText(itemKeyOfName(name));
};

export { vanillaItemText };
