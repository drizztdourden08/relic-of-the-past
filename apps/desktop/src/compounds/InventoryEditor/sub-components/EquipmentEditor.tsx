/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { useMemo } from 'react';
import type { MouseEvent } from 'react';
import { Box, Image } from '@drizztdourden08/tessera/primitives';
import { PauseBorderBox } from '@app/primitives/PauseBorderBox';
import { PauseEquipSlot } from '@app/composites/PauseEquipSlot';
import { EQUIP_PANEL, GEAR, HEART_PIECE_COLUMN, HEART_PIECE_MAX, SNES_TILE } from '../InventoryEditor.constants';
import { isSlotOwned } from '../behavior/is-slot-owned';
import { slotValueOf } from '../behavior/slot-value-of';
import { specByGear } from '../behavior/spec-by-gear';
import { DungeonItemsRow } from './DungeonItemsRow';
import { EditorHeading } from './EditorHeading';
import { SlotCell } from './SlotCell';
import type { OpenVia, SlotPanelProps, SlotSpec } from '../InventoryEditor.type';

const noHover = (): void => undefined;

const EquipmentEditor = ({ view, specs, marked, scale, spritesBase, onHover, onOpen, write }: SlotPanelProps) => {
  const t = useT();
  const byGear = useMemo(() => specByGear(specs), [specs]);
  const { equipment, dungeon } = view;
  const tile = SNES_TILE * scale;
  const nextHeartPieces = (equipment.heartPieces + 1) % (HEART_PIECE_MAX + 1);

  const openSlot = (spec: SlotSpec, via: OpenVia) => (e: MouseEvent<HTMLButtonElement>) => onOpen({ spec, anchor: e.currentTarget, via });

  return (
    <PauseBorderBox color="yellow" cols={EQUIP_PANEL.cols} rows={EQUIP_PANEL.rows} scale={scale} spritesBase={spritesBase}>
      <Box className="inventory-editor__corner">
        <EditorHeading name="equipment" tiles={5} cols={EQUIP_PANEL.cols} scale={scale} spritesBase={spritesBase} />
      </Box>

      {GEAR.map(({ gear, col }) => {
        const spec = byGear.get(gear);
        if (!spec) return null;
        const value = slotValueOf(spec, view);
        const owned = isSlotOwned(spec, value);
        const ghost = spec.tiers.find((tier) => tier.value > 0)?.sprite ?? null;
        return (
          <SlotCell
            key={gear}
            size={tile * 2}
            owned={owned}
            menu
            marked={marked.has(spec.slot)}
            ghost={ghost ? `${spritesBase}${ghost}.png` : null}
            title={spec.tiers.find((tier) => tier.value === value)?.label ?? spec.nameKey}
            style={{ position: 'absolute', top: tile * EQUIP_PANEL.itemRow, left: tile * col }}
            onClick={openSlot(spec, 'click')}
            onOpenList={openSlot(spec, 'list')}
            onHover={(active) => onHover(active ? spec.slot : null)}
          >
            {owned && <PauseEquipSlot type={gear} level={value} scale={scale} spritesBase={spritesBase} />}
          </SlotCell>
        );
      })}

      <Box className="inventory-editor__rule" style={{ top: tile * EQUIP_PANEL.ruleRow, width: tile * EQUIP_PANEL.cols, height: tile }}>
        {Array.from({ length: EQUIP_PANEL.cols }, (_, i) => (
          <Image key={i} src={`${spritesBase}font-dot.png`} alt="" draggable={false} width={tile} height={tile} className="inventory-editor__pixel" />
        ))}
      </Box>

      {dungeon ? (
        <DungeonItemsRow dungeon={dungeon} scale={scale} spritesBase={spritesBase} write={write} />
      ) : (
        <SlotCell
          size={tile * 2} owned menu={false} ghost={null}
          title={t('views-cheats:items.heartPieces', { count: equipment.heartPieces, max: HEART_PIECE_MAX + 1 })}
          style={{ position: 'absolute', top: tile * EQUIP_PANEL.bottomRow, left: tile * HEART_PIECE_COLUMN }}
          onClick={() => write({ op: 'progress', kind: 'heartPieces', value: nextHeartPieces })}
          onHover={noHover}
        >
          <PauseEquipSlot type="heartPiece" level={equipment.heartPieces} scale={scale} spritesBase={spritesBase} />
        </SlotCell>
      )}
    </PauseBorderBox>
  );
};

export { EquipmentEditor };
