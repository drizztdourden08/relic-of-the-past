/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { PauseBorderBox } from '@app/primitives/PauseBorderBox';
import { PauseButtonLabel } from '@app/composites/PauseButtonLabel';
import { PauseEquipSlot } from '@app/composites/PauseEquipSlot';
import { ABILITY_ORDER, ABILITY_PANEL, SNES_TILE } from '../InventoryEditor.constants';
import { isSlotOwned } from '../behavior/is-slot-owned';
import { slotValueOf } from '../behavior/slot-value-of';
import { givableTier } from '../behavior/givable-tier';
import { slotCellLook } from '../behavior/slot-cell-look';
import { specByGear } from '../behavior/spec-by-gear';
import { useSlotClick } from '../behavior/useSlotClick';
import { AbilityTextGrid } from './AbilityTextGrid';
import { EditorHeading } from './EditorHeading';
import { SlotCell } from './SlotCell';
import type { SlotPanelProps } from '../InventoryEditor.type';

const AbilitiesEditor = ({ view, specs, marked, scale, spritesBase, onHover, onOpen, write }: SlotPanelProps) => {
  const byGear = useMemo(() => specByGear(specs), [specs]);
  const { click, flashKey, isFlashing } = useSlotClick({ onOpen, write });
  const tile = SNES_TILE * scale;

  return (
    <Box className="inventory-editor__panel">
      <PauseBorderBox color="red" cols={ABILITY_PANEL.cols} rows={ABILITY_PANEL.rows} scale={scale} spritesBase={spritesBase}>
        <Box className="inventory-editor__corner">
          <PauseButtonLabel button="a" scale={scale} spritesBase={spritesBase} />
        </Box>
        <AbilityTextGrid view={view} scale={scale} spritesBase={spritesBase} />
        <Box
          className="inventory-editor__passives"
          style={{ top: tile * ABILITY_PANEL.slotRow, left: tile * ABILITY_PANEL.left, width: tile * ABILITY_PANEL.width }}
        >
          {ABILITY_ORDER.map((gear) => {
            const spec = byGear.get(gear);
            if (!spec) return null;
            const value = slotValueOf(spec, view);
            const owned = isSlotOwned(spec, value);
            return (
              <SlotCell
                key={flashKey(spec.slot)}
                size={tile * 2}
                {...slotCellLook(spec, { value, owned, ghostSprite: givableTier(spec)?.sprite ?? null, spritesBase })}
                flash={isFlashing(spec.slot)}
                marked={marked.has(spec.slot)}
                onClick={(e) => click(spec, owned, e)}
                onOpenList={(e) => onOpen({ spec, anchor: e.currentTarget, via: 'list' })}
                onHover={(active) => onHover(active ? spec.slot : null)}
              >
                {owned && <PauseEquipSlot type={gear} level={value} scale={scale} spritesBase={spritesBase} />}
              </SlotCell>
            );
          })}
        </Box>
      </PauseBorderBox>
      <Box className="inventory-editor__label" style={{ left: tile * ABILITY_PANEL.left }}>
        <EditorHeading name="do" tiles={2} cols={ABILITY_PANEL.cols - ABILITY_PANEL.left} scale={scale} spritesBase={spritesBase} />
      </Box>
    </Box>
  );
};

export { AbilitiesEditor };
