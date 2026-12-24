/* @layer renderer-components @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { getSlotSprite, PauseItemSlot } from '@app/composites/PauseItemSlot';
import { BOTTLE_SLOT_INDEX, EMPTY_BOTTLE, SNES_TILE } from '../InventoryEditor.constants';
import { givableTier } from '../behavior/givable-tier';
import { slotCellLook } from '../behavior/slot-cell-look';
import { SlotCell } from './SlotCell';
import type { ItemGridCellProps, SlotSpec } from '../InventoryEditor.type';

const ghostSpriteOf = (spec: SlotSpec): string | null =>
  (spec.kind === 'bottle' ? getSlotSprite(BOTTLE_SLOT_INDEX, EMPTY_BOTTLE) : (givableTier(spec)?.sprite ?? null));

const ItemGridCell = (props: ItemGridCellProps) => {
  const { slot, spec, value, shown, selected, flash, marked, scale, spritesBase, onClick, onOpen, onHover } = props;
  const owned = value > 0;
  const tierMark = spec.kind !== 'flag' && spec.kind !== 'bottle' && value > 1;

  return (
    <SlotCell
      size={SNES_TILE * scale * 2}
      {...slotCellLook(spec, { value, owned, ghostSprite: ghostSpriteOf(spec), spritesBase })}
      flash={flash}
      marked={marked}
      onClick={(e) => onClick(spec, owned, e)}
      onOpenList={(e) => onOpen({ spec, anchor: e.currentTarget, via: 'list' })}
      onHover={(active) => onHover(active ? slot : null)}
    >
      <PauseItemSlot
        saveSlotIndex={slot}
        itemValue={shown}
        selected={selected}
        animate={false}
        scale={scale}
        spritesBase={spritesBase}
      />
      {tierMark && <Text className="inventory-editor__tier">{value}</Text>}
    </SlotCell>
  );
};

export { ItemGridCell };
