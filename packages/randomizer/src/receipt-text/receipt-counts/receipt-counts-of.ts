/* @layer shared-game @kind logic */
import { KEY_DROP_LOCATIONS } from '../../world/scope-tables';
import { classTally } from './class-tally';
import { countClassOf } from './count-class-of';
import type { ItemKey } from '../../world/item-ids';
import type { LocationKey } from '../../world/location-key';
import type { ReceiptCount, ReceiptCountOf, ReceiptCountSource } from './receipt-counts.type';

const receiptCountsOf = (source: ReceiptCountSource): ReceiptCountOf => {
  const { locations, keyDropShuffle, completed, triforceRequired, ownItems, gifts = [] } = source;
  const placed = Object.entries(locations) as [LocationKey, ItemKey][];
  const here = new Map(placed.filter(([where]) => keyDropShuffle || !KEY_DROP_LOCATIONS.has(where)));
  const totals = classTally(ownItems ?? here.values());
  const found = classTally([...[...here].filter(([where]) => completed.has(where)).map(([, item]) => item), ...gifts]);
  return (location) => {
    const item = here.get(location);
    const countClass = item === undefined ? undefined : countClassOf(item);
    if (countClass === undefined) return undefined;
    const ordinal = (found.get(countClass) ?? 0) + (completed.has(location) ? 0 : 1);
    const count: ReceiptCount = { ordinal, total: Math.max(totals.get(countClass) ?? 0, ordinal) };
    return countClass === 'triforce' && triforceRequired !== undefined ? { ...count, required: triforceRequired } : count;
  };
};

export { receiptCountsOf };
