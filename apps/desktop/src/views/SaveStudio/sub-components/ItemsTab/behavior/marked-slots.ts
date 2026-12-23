/* @layer renderer-components @kind logic */
import { slotOffset } from '@rotp/game-core';
import type { SaveWarning } from '@rotp/game-core';
import type { SlotSpec } from '@app/compounds/InventoryEditor';

/** The slots whose byte carries a warning, for the editor to outline. */
const markedSlots = (specs: ReadonlyMap<number, SlotSpec>, warnings: readonly SaveWarning[]): ReadonlySet<number> => {
  const flagged = new Set(warnings.map((warning) => warning.offset));
  return new Set([...specs.keys()].filter((slot) => flagged.has(slotOffset(slot) ?? -1)));
};

export { markedSlots };
