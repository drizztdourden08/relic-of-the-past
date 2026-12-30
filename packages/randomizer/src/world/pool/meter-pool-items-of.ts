/* @layer shared-game @kind logic */
import { MAGIC_ITEMS } from './pool-tables.constants';
import type { ItemKey } from '../item-ids';
import type { MeterPoolItems } from './pool.type';

// The bat asks for powder, which takes magic. When he keeps his own upgrade, a meter that starts empty needs another one in the world.
const meterPoolItemsOf = (meterItems: readonly ItemKey[], meterSpotLocked: boolean, startsEmpty = false): MeterPoolItems => {
  const [vanillaItem, padding] = MAGIC_ITEMS;
  const items = [...meterItems];
  const kept = items.filter((item) => item === vanillaItem).length;
  if (meterSpotLocked && (kept === 0 || (startsEmpty && items.length === 1))) items.push(vanillaItem);
  const magicRow = items.slice(0, MAGIC_ITEMS.length);
  while (magicRow.length < MAGIC_ITEMS.length) magicRow.push(padding);
  return { magicRow, overflow: items.slice(MAGIC_ITEMS.length) };
};

export { meterPoolItemsOf };
