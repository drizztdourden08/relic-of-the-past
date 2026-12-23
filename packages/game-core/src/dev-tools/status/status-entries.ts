/* @layer bridge-wasm @kind data */
import { CheatSlot } from '../../cheats/cheats.constants';
import { INVENTORY_OFFSETS } from '../../save-file/offline-inventory.constants';
import { PROGRESS_OFFSETS } from '../../save-file/progress-offsets';
import type { StatusEntry } from './status.type';

const homed = (list: ReadonlyArray<number | null>, index: number): number => {
  const offset = list[index];
  if (offset === null || offset === undefined) throw new Error(`status table: no offset at index ${index}`);
  return offset;
};

const inventory = (index: number): number => homed(INVENTORY_OFFSETS, index);
const progress = (index: number): number => homed(PROGRESS_OFFSETS, index);

const BOTTLE_INDEX_SLOT = 15;
const LAST_GEAR_LEVEL_SLOT = CheatSlot.Armor;
const FIRST_BOTTLE = 26;
const BOTTLE_COUNT = 4;

/** Save offset of a cheat-console slot, read from the inventory offsets the offline reader keeps. */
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

const stat = (name: string, offset: number, about: string, exportName?: string, width: 1 | 2 = 1): StatusEntry => ({
  name, offset, width, about, rule: exportName ? { exportName, args: (value) => [value] } : undefined,
});

const PAUSE_ITEMS: ReadonlyArray<string | null> = [
  'bow', 'boomerang', 'hookshot', null, 'powder', 'fire-rod', 'ice-rod', 'bombos', 'ether', 'quake',
  'lamp', 'hammer', 'flute', 'bug-net', 'book', 'bottle-index', 'cane-of-somaria', 'cane-of-byrna',
  'cape', 'mirror',
];

const GEAR: ReadonlyArray<readonly [string, number]> = [
  ['gloves', CheatSlot.Gloves], ['boots', CheatSlot.Boots], ['flippers', CheatSlot.Flippers],
  ['moon-pearl', CheatSlot.MoonPearl], ['sword', CheatSlot.Sword], ['shield', CheatSlot.Shield],
  ['armor', CheatSlot.Armor], ['pendants', CheatSlot.Pendants], ['crystals', CheatSlot.Crystals],
  ['heart-pieces', CheatSlot.HeartPieces],
];

const BOTTLES: StatusEntry[] = Array.from({ length: BOTTLE_COUNT }, (_, bottle) => ({
  name: `bottle-${bottle + 1}`,
  offset: inventory(FIRST_BOTTLE + bottle),
  width: 1,
  about: 'bottle contents: 0 none, 2 empty, 3 red, 4 green, 5 blue potion, 6 fairy, 7 bee, 8 good bee',
  rule: { exportName: 'WasmCheatSetBottle', args: (value) => [bottle, value] },
}));

const STORY: StatusEntry[] = [
  stat('stage', progress(0), 'story progress stage: 0 start, 1 sword in hand, 2 princess rescued, 3 after the castle tower'),
  stat('progress-flags', progress(1), 'progress flag bits (0x3C6): uncle, priest and escape steps'),
  stat('progress-3', progress(2), 'late progress flag bits (0x3C9): hobo, bottle seller, smith, purple chest'),
  stat('map-marker', progress(20), 'which goal markers the overworld map shows'),
  stat('starting-point', progress(19), 'where a continue starts: the index of the starting-point entrance'),
  stat('world', 0x3ca, '0 light world, 0x40 dark world; rotp_teleport moves Link, this byte alone does not'),
  stat('follower', progress(13), 'who follows Link: 0 nobody, 1 princess, 4 old man, 6 blind maiden, 7 frog, 13 super bomb'),
];

const STATS: StatusEntry[] = [
  stat('health', 0x36d, 'current health, 8 per heart', 'WasmCheatSetHealth'),
  stat('max-health', inventory(33), 'heart containers, 8 per heart, 8 to 160', 'WasmCheatSetMaxHealth'),
  stat('magic', 0x36e, 'magic meter, 0 to 128', 'WasmCheatSetMagic'),
  stat('magic-consumption', progress(8), 'magic cost level: 0 normal, 1 half, 2 quarter'),
  stat('rupees', 0x360, 'rupee goal; the shown counter runs to it', 'WasmCheatSetRupees', 2),
  stat('rupees-shown', 0x362, 'rupee counter on the HUD', undefined, 2),
  stat('bombs', inventory(3), 'bomb count', 'WasmCheatSetBombs'),
  stat('arrows', 0x377, 'arrow count', 'WasmCheatSetArrows'),
  stat('keys', progress(14), 'small keys of the dungeon Link is in, 0xFF outside one', 'WasmCheatSetSmallKeys'),
  stat('bomb-upgrades', progress(23), 'bomb capacity upgrades bought'),
  stat('arrow-upgrades', progress(24), 'arrow capacity upgrades bought'),
  stat('ability-flags', 0x379, 'ability bits: 0x02 swim, 0x04 run, 0x80 lift'),
  stat('compasses', 0x364, 'one bit per dungeon', undefined, 2),
  stat('big-keys', progress(15), 'one bit per dungeon', undefined, 2),
  stat('dungeon-maps', 0x368, 'one bit per dungeon', undefined, 2),
];

const ITEMS: StatusEntry[] = PAUSE_ITEMS.flatMap((name, slot) => (name ? [slotEntry(name, slot)] : []));

const STATUS_ENTRIES: readonly StatusEntry[] = [
  ...STORY, ...STATS, ...ITEMS, ...GEAR.map(([name, slot]) => slotEntry(name, slot)), ...BOTTLES,
];

export { STATUS_ENTRIES };
