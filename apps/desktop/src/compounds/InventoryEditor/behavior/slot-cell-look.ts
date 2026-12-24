/* @layer renderer-components @kind logic */
import type { SlotCellLookParams, SlotSpec } from '../InventoryEditor.type';
import { givableTier } from './givable-tier';

const slotCellLook = (spec: SlotSpec, params: SlotCellLookParams) => {
  const { value, owned, ghostSprite, spritesBase } = params;
  return {
    owned,
    menu: owned,
    ghost: ghostSprite ? `${spritesBase}${ghostSprite}.png` : null,
    title: spec.tiers.find((tier) => tier.value === value)?.label ?? givableTier(spec)?.label ?? spec.nameKey,
  };
};

export { slotCellLook };
