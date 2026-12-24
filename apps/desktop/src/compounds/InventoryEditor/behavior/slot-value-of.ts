/* @layer renderer-components @kind logic */
import type { InventoryView, SlotSpec } from '../InventoryEditor.type';

const slotValueOf = (spec: SlotSpec, view: Pick<InventoryView, 'items' | 'equipment'>): number =>
  (spec.gear ? view.equipment[spec.gear] : (view.items[spec.slot] ?? 0));

export { slotValueOf };
