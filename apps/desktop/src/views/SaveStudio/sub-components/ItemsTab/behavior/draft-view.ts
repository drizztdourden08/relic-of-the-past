/* @layer renderer-components @kind logic */
import { PROGRESS_OFFSETS } from '@rotp/game-core';
import { CheatSlot } from '@app/game';
import type { InventoryView } from '@app/compounds/InventoryEditor';
import { ABILITY_FLAGS_ID, BOTTLE_FIELD_IDS, CRYSTAL_ID, GRID_SLOT_COUNT, PENDANT_ID } from '../ItemsTab.constants';
import { byteOf } from './byte-of';
import { slotByte } from './slot-byte';
import { valueOf } from './value-of';

/** The inventory of a save block in the shape the inventory editor draws. A file is outside every dungeon. */
const draftView = (block: Uint8Array): InventoryView => ({
  items: Array.from({ length: GRID_SLOT_COUNT }, (_, slot) => slotByte(block, slot)),
  bottles: BOTTLE_FIELD_IDS.map((id) => valueOf(block, id)),
  equipment: {
    gloves: slotByte(block, CheatSlot.Gloves),
    boots: slotByte(block, CheatSlot.Boots),
    flippers: slotByte(block, CheatSlot.Flippers),
    moonPearl: slotByte(block, CheatSlot.MoonPearl),
    sword: slotByte(block, CheatSlot.Sword),
    shield: slotByte(block, CheatSlot.Shield),
    armor: slotByte(block, CheatSlot.Armor),
    heartPieces: slotByte(block, CheatSlot.HeartPieces),
    abilityFlags: byteOf(block, ABILITY_FLAGS_ID),
  },
  pendants: byteOf(block, PENDANT_ID),
  crystals: byteOf(block, CRYSTAL_ID),
  progressIndicator: block[PROGRESS_OFFSETS[0] ?? 0] ?? 0,
  dungeon: null,
});

export { draftView };
