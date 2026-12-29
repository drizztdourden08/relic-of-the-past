/* @layer shared-game @kind logic */
import type { ItemKey } from '../../item-ids';

const withoutStarted = (items: readonly ItemKey[], started: ItemKey[]): ItemKey[] => items.filter((item) => {
  const index = started.indexOf(item);
  if (index === -1) return true;
  started.splice(index, 1);
  return false;
});

export { withoutStarted };
