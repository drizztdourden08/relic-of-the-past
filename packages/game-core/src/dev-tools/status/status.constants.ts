/* @layer bridge-wasm @kind constants */
import { CheatSlot } from '../../cheats/cheats.constants';
import { INVENTORY_OFFSETS } from '../../save-file/offline-inventory.constants';
import { PROGRESS_OFFSETS } from '../../save-file/progress-offsets';
import type { StatRow } from './status.type';

const ROOM_COUNT = 0x128;
const OVERWORLD_FLAG_COUNT = 0x82;
const BITS_PER_BYTE = 8;
const PARAMETRIC = /^(room|overworld|event):(.+)$/i;
const FAMILIES = ['room:<index>', 'overworld:<index>', 'event:<check id, check name or bit>'];

const RULE_IGNORED =
  'the game-side rule left the value as it was: the cheats gate is closed for this core, Vanilla Safe is on, '
  + 'or the value is out of range. Turn the cheats on for the profile (in a headless core, gate word 3), '
  + 'or pass raw to write the byte itself';

const BOTTLE_INDEX_SLOT = 15;
const LAST_GEAR_LEVEL_SLOT = CheatSlot.Armor;
const FIRST_BOTTLE = 26;
const BOTTLE_COUNT = 4;
const BOTTLE_ABOUT = 'bottle contents: 0 none, 2 empty, 3 red, 4 green, 5 blue potion, 6 fairy, 7 bee, 8 good bee';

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

const STORY_ROWS: readonly StatRow[] = [
  { name: 'stage', offset: PROGRESS_OFFSETS[0], about: 'story progress stage: 0 start, 1 sword in hand, 2 princess rescued, 3 after the castle tower' },
  { name: 'progress-flags', offset: PROGRESS_OFFSETS[1], about: 'progress flag bits (0x3C6): uncle, priest and escape steps' },
  { name: 'progress-3', offset: PROGRESS_OFFSETS[2], about: 'late progress flag bits (0x3C9): hobo, bottle seller, smith, purple chest' },
  { name: 'map-marker', offset: PROGRESS_OFFSETS[20], about: 'which goal markers the overworld map shows' },
  { name: 'starting-point', offset: PROGRESS_OFFSETS[19], about: 'where a continue starts: the index of the starting-point entrance' },
  { name: 'world', offset: 0x3ca, about: '0 light world, 0x40 dark world; rotp_teleport moves Link, this byte alone does not' },
  { name: 'follower', offset: PROGRESS_OFFSETS[13], about: 'who follows Link: 0 nobody, 1 princess, 4 old man, 6 blind maiden, 7 frog, 13 super bomb' },
];

const STAT_ROWS: readonly StatRow[] = [
  { name: 'health', offset: 0x36d, about: 'current health, 8 per heart', exportName: 'WasmCheatSetHealth' },
  { name: 'max-health', offset: INVENTORY_OFFSETS[33], about: 'heart containers, 8 per heart, 8 to 160', exportName: 'WasmCheatSetMaxHealth' },
  { name: 'magic', offset: 0x36e, about: 'magic meter, 0 to 128', exportName: 'WasmCheatSetMagic' },
  { name: 'magic-consumption', offset: PROGRESS_OFFSETS[8], about: 'magic cost level: 0 normal, 1 half, 2 quarter' },
  { name: 'rupees', offset: 0x360, about: 'rupee goal; the shown counter runs to it', exportName: 'WasmCheatSetRupees', width: 2 },
  { name: 'rupees-shown', offset: 0x362, about: 'rupee counter on the HUD', width: 2 },
  { name: 'bombs', offset: INVENTORY_OFFSETS[3], about: 'bomb count', exportName: 'WasmCheatSetBombs' },
  { name: 'arrows', offset: 0x377, about: 'arrow count', exportName: 'WasmCheatSetArrows' },
  { name: 'keys', offset: PROGRESS_OFFSETS[14], about: 'small keys of the dungeon Link is in, 0xFF outside one', exportName: 'WasmCheatSetSmallKeys' },
  { name: 'bomb-upgrades', offset: PROGRESS_OFFSETS[23], about: 'bomb capacity upgrades bought' },
  { name: 'arrow-upgrades', offset: PROGRESS_OFFSETS[24], about: 'arrow capacity upgrades bought' },
  { name: 'ability-flags', offset: 0x379, about: 'ability bits: 0x02 swim, 0x04 run, 0x80 lift' },
  { name: 'compasses', offset: 0x364, about: 'one bit per dungeon', width: 2 },
  { name: 'big-keys', offset: PROGRESS_OFFSETS[15], about: 'one bit per dungeon', width: 2 },
  { name: 'dungeon-maps', offset: 0x368, about: 'one bit per dungeon', width: 2 },
];

export {
  BITS_PER_BYTE, BOTTLE_ABOUT, BOTTLE_COUNT, BOTTLE_INDEX_SLOT, FAMILIES, FIRST_BOTTLE, GEAR, LAST_GEAR_LEVEL_SLOT,
  OVERWORLD_FLAG_COUNT, PARAMETRIC, PAUSE_ITEMS, ROOM_COUNT, RULE_IGNORED, STAT_ROWS, STORY_ROWS,
};
