/* @layer renderer-lib @kind logic */
import { sameControl } from '@rotp/input-mapping';
import type { ExtraVerbUse } from '@rotp/input-mapping';
import type { SlotIndex } from '@rotp/game-data';
import { SIDE_PRESSES } from './menu-presses.constants';
import { pressBindings } from './press-bindings';

const sideSlots = (use: ExtraVerbUse): SlotIndex[] => {
  const sides = pressBindings(use).filter(([press, { type }]) => SIDE_PRESSES.includes(press) && type !== 'none');
  return use.bindings.slots
    .filter((slot) => sides.some(([, binding]) => sameControl(binding, slot.binding)))
    .map(({ index }) => index);
};

export { sideSlots };
