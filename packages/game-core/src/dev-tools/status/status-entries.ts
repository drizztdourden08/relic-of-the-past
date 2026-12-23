/* @layer bridge-wasm @kind logic */
import { INVENTORY_OFFSETS } from '../../save-file/offline-inventory.constants';
import {
  BOTTLE_ABOUT, BOTTLE_COUNT, BOTTLE_INDEX_SLOT, FIRST_BOTTLE, GEAR, LAST_GEAR_LEVEL_SLOT, PAUSE_ITEMS, STAT_ROWS,
  STORY_ROWS,
} from './status.constants';
import type { StatRow, StatusEntry } from './status.type';

const homed = (offset: number | null | undefined, what: string): number => {
  if (offset === null || offset === undefined) throw new Error(`status table: no offset for ${what}`);
  return offset;
};

const inventory = (index: number): number => homed(INVENTORY_OFFSETS[index], `inventory index ${index}`);

const slotOffset = (slot: number): number => {
  if (slot < BOTTLE_INDEX_SLOT) return inventory(slot);
  if (slot === BOTTLE_INDEX_SLOT) return inventory(slot - 1) + 1;
  return slot <= LAST_GEAR_LEVEL_SLOT ? inventory(slot - 1) : inventory(slot + 3);
};

const slotEntry = (name: string, slot: number): StatusEntry => ({
  name,
  offset: slotOffset(slot),
  width: 1,
  about: `item or gear level, 0 = not owned (cheat slot ${slot})`,
  rule: { exportName: 'WasmCheatSetInventorySlot', args: (value) => [slot, value] },
});

const statEntry = ({ name, offset, about, exportName, width = 1 }: StatRow): StatusEntry => ({
  name,
  offset: homed(offset, name),
  width,
  about,
  rule: exportName ? { exportName, args: (value) => [value] } : undefined,
});

const bottleEntry = (bottle: number): StatusEntry => ({
  name: `bottle-${bottle + 1}`,
  offset: inventory(FIRST_BOTTLE + bottle),
  width: 1,
  about: BOTTLE_ABOUT,
  rule: { exportName: 'WasmCheatSetBottle', args: (value) => [bottle, value] },
});

const statusEntries: readonly StatusEntry[] = [
  ...STORY_ROWS.map(statEntry),
  ...STAT_ROWS.map(statEntry),
  ...PAUSE_ITEMS.flatMap((name, slot) => (name ? [slotEntry(name, slot)] : [])),
  ...GEAR.map(([name, slot]) => slotEntry(name, slot)),
  ...Array.from({ length: BOTTLE_COUNT }, (_, bottle) => bottleEntry(bottle)),
];

export { statusEntries };
