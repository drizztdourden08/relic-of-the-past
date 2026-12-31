/* @layer shared-game @kind logic */
import type { ItemId } from '../../../data';
import type { RunContext } from '../check-grouping/check-grouping.type';
import type { ShownItemsParams } from './check-contents.type';

const recordedItemOf = (id: string, run?: RunContext): ItemId | undefined =>
  run?.placedItems?.get(id) ?? run?.liveItems?.get(id);

const isUnknown = (id: string, run?: RunContext): boolean =>
  run?.kind === 'online' || run?.hidesClosed === true || run?.untold?.has(id) === true;

const shownItemsOf = (params: ShownItemsParams): (ItemId | undefined)[] => {
  const { check, run, override, receipt, expand = false } = params;
  if (run?.hidesItems === true) return [undefined];
  if (override !== undefined) return [override];
  const recorded = recordedItemOf(check.id, run);
  if (recorded !== undefined) return [recorded];
  if (receipt !== undefined) return [receipt];
  if (isUnknown(check.id, run)) return [undefined];
  if (expand && check.vanillaItemIds.length > 1) return [...check.vanillaItemIds];
  return [check.vanillaItemIds[0]];
};

export { shownItemsOf };
