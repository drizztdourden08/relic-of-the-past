/* @layer renderer-components @kind logic */
import type { GearKey, SlotSpec } from '../InventoryEditor.type';

const specByGear = (specs: Map<number, SlotSpec>): Map<GearKey, SlotSpec> => {
  const byGear = new Map<GearKey, SlotSpec>();
  specs.forEach((spec) => {
    if (spec.gear) byGear.set(spec.gear, spec);
  });
  return byGear;
};

export { specByGear };
