/* @layer shared-game @kind logic */
import { isForeignItem } from '../../archipelago/foreign-item';
import { isUnrecordedItem } from '../item-ids';
import { namedText } from '../options/named-text';
import { itemKeyName } from './item-key-name';
import type { ItemKey } from '../item-ids';

const itemNameText = (item: ItemKey): string => {
  const name = itemKeyName(item);
  return isForeignItem(item) || isUnrecordedItem(item) ? name : namedText(`record-items:${item}.name`, name);
};

export { itemNameText };
