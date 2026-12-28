/* @layer shared-game @kind logic */
import { itemKeyName } from '../../world/display-names/item-key-name';
import { numberedItemLabel } from '../numbered-item-label';
import type { LocationKey } from '../../world/location-key';
import type { HintLineSources } from './hint-lines.type';

const placedItemText = (location: LocationKey, { items, voice }: HintLineSources): string => {
  const item = items[location];
  return item === undefined ? '' : numberedItemLabel(itemKeyName(item), undefined, voice);
};

export { placedItemText };
