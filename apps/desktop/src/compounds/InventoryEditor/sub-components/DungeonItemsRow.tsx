/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box } from '@drizztdourden08/tessera/primitives';
import type { DungeonItemKind } from '@rotp/game-core';
import { EQUIP_SPRITES, PauseEquipSlot } from '@app/composites/PauseEquipSlot';
import { DUNGEON_BIT_TOP, DUNGEON_ITEMS, EQUIP_PANEL, SNES_TILE } from '../InventoryEditor.constants';
import { EditorHeading } from './EditorHeading';
import { SlotCell } from './SlotCell';
import type { DungeonItemsRowProps } from '../InventoryEditor.type';

const noHover = (): void => undefined;

const DungeonItemsRow = ({ dungeon, scale, spritesBase, write }: DungeonItemsRowProps) => {
  const t = useT();
  const text = useText();
  const { palaceIndex, hasBigKey } = dungeon;
  const shown = DUNGEON_ITEMS.filter(({ kind }) => hasBigKey || kind !== 'bigKey');
  const tile = SNES_TILE * scale;
  const bit = DUNGEON_BIT_TOP >> (palaceIndex >> 1);
  const held: Record<DungeonItemKind, boolean> = {
    map: (dungeon.maps & bit) !== 0,
    compass: (dungeon.compasses & bit) !== 0,
    bigKey: (dungeon.bigKeys & bit) !== 0,
  };

  return (
    <>
      <Box className="inventory-editor__at" style={{ top: tile * EQUIP_PANEL.labelRow, left: 0 }}>
        <EditorHeading name="dungeon-item" tiles={7} cols={EQUIP_PANEL.cols} scale={scale} spritesBase={spritesBase} />
      </Box>
      {shown.map(({ kind, type, col, label }) => (
        <SlotCell
          key={kind}
          size={tile * 2}
          owned={held[kind]}
          menu={false}
          ghost={`${spritesBase}${EQUIP_SPRITES[type]?.[1]}.png`}
          title={t('views-cheats:items.toggle', { name: text(label), action: held[kind] ? 'take' : 'give' })}
          style={{ position: 'absolute', top: tile * EQUIP_PANEL.bottomRow, left: tile * col }}
          onClick={() => write({ op: 'dungeon', kind, palaceIndex, on: !held[kind] })}
          onHover={noHover}
        >
          {held[kind] && <PauseEquipSlot type={type} level={1} scale={scale} spritesBase={spritesBase} />}
        </SlotCell>
      ))}
    </>
  );
};

export { DungeonItemsRow };
