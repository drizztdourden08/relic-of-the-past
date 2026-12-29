/* @layer bridge-wasm @kind logic */
import { isForeignItem } from '../archipelago/foreign-item';
import { ownedItemText, placedItemText } from '../receipt-text/hint-lines';
import type { HintLineSources } from '../receipt-text/hint-lines';
import type { LocationKey } from '../world/location-key';
import type { ForeignItemOf } from './foreign-item-line';

const itemTextAt = (location: LocationKey, sources: HintLineSources, foreignItemOf?: ForeignItemOf): string => {
  const item = sources.items[location];
  if (item === undefined || !isForeignItem(item)) return placedItemText(location, sources);
  const foreign = foreignItemOf?.(location);
  return ownedItemText({ item: foreign?.item ?? '', player: foreign?.owner, game: foreign?.game }, sources);
};

export { itemTextAt };
