/* @layer bridge-wasm @kind constants */
import type { LADDERS, SIMPLE } from '../../tracker/item-ids';
import type { CheckId, ItemId } from '@rotp/game-data';
import type { DungeonPartField, FileState, WriteRefusal } from '../writers';
import type { ItemGrant, LoadoutId, PresetTarget } from './preset.type';

const PRESET_LABEL_KEY = 'save-studio-presets:change.applied';

const PRESET_NAME_KEY: Record<Exclude<PresetTarget['kind'], 'loadout'>, string> = {
  'dungeon-ready': 'save-studio-presets:name.dungeon-ready',
  'dungeon-done': 'save-studio-presets:name.dungeon-done',
  'event-ready': 'save-studio-presets:name.event-ready',
};

const LOADOUT_NAME_KEY: Record<LoadoutId, string> = {
  'every-item': 'save-studio-presets:name.every-item',
  'starting-gear': 'save-studio-presets:name.starting-gear',
};

const LADDER_FIELDS: Record<keyof typeof LADDERS, { fieldId: string; step: number }> = {
  sword: { fieldId: 'equip.sword', step: 1 },
  shield: { fieldId: 'equip.shield', step: 1 },
  mail: { fieldId: 'equip.armor', step: 1 },
  lift: { fieldId: 'equip.gloves', step: 1 },
  bow: { fieldId: 'item.bow', step: 2 },
};

const VALUE_FIELDS = { boomerang: 'item.boomerang', mushroom: 'item.mushroom', flute: 'item.flute' } as const;

const SIMPLE_FIELDS: Record<keyof typeof SIMPLE, string> = {
  hookshot: 'item.hookshot',
  bombs: 'item.bombs',
  fireRod: 'item.fire-rod',
  iceRod: 'item.ice-rod',
  bombos: 'item.bombos',
  ether: 'item.ether',
  quake: 'item.quake',
  lamp: 'item.lamp',
  hammer: 'item.hammer',
  bugNet: 'item.bug-net',
  book: 'item.book',
  somaria: 'item.somaria',
  byrna: 'item.byrna',
  cape: 'item.cape',
  boots: 'equip.boots',
  flippers: 'equip.flippers',
  moonPearl: 'equip.moon-pearl',
};

const BOW_FIELD_ID = 'item.bow';
const ARROWS_FIELD_ID = 'counter.arrows';
const HELD_ARROWS = 30;
const BOMBS_FIELD_ID = 'item.bombs';
const HELD_BOMBS = 10;
const MIRROR_FIELD_ID = 'item.mirror';
const MIRROR_HELD = 2;

const BOTTLE_FIELD_IDS: readonly string[] = ['item.bottle.1', 'item.bottle.2', 'item.bottle.3', 'item.bottle.4'];
const BOTTLE_INDEX_ID = 'item.bottle-index';
const EMPTY_BOTTLE = 2;

const HEART_CONTAINER_RECEIVE_IDS: readonly number[] = [38, 62, 63];
const HEART_PIECE_RECEIVE_ID = 23;
const HEART = 8;
const PIECES_PER_HEART = 4;
const HEALTH_CAPACITY_ID = 'counter.health-capacity';
const HEALTH_ID = 'counter.health';
const HEART_PIECES_ID = 'counter.heart-pieces';

const PENDANT_FIELD_ID = 'pendant.courage';
const CRYSTAL_FIELD_ID = 'crystal.1';

const SWORD_AND_SHIELD_RECEIVE_ID = 0;
const SWORD_AND_SHIELD: ItemGrant = { sets: [['equip.sword', 1], ['equip.shield', 1]] };

const RESCUE_CHECK_ID: CheckId = 'check-004';
const ENDING_CHECK_ID: CheckId = 'check-352';
const INTRO_CHECK_IDS: readonly CheckId[] = ['check-300', 'check-017', 'check-002', RESCUE_CHECK_ID];

const PRE_RESCUE_CHECK_IDS: readonly CheckId[] = ['check-001', ...INTRO_CHECK_IDS];

const SILENT_REFUSALS: readonly WriteRefusal[] = ['derived', 'shop-or-pond'];

const CHEST_PARTS: Partial<Record<ItemId, DungeonPartField>> = { 'item-038': 'compass', 'item-051': 'big-key', 'item-052': 'map' };

const GEAR_GROUPS: readonly string[] = ['inventory', 'equipment'];

const IDENTITY_GROUPS: readonly string[] = ['managed'];

const DEATHS_FIELD = /^dungeon\.\d+\.deaths$/;

const PLACEHOLDER_NAME = 'LINK';

const NEW_FILE: FileState = { inventory: new Set(), completed: new Set() };

export {
  ARROWS_FIELD_ID, BOMBS_FIELD_ID, BOTTLE_FIELD_IDS, BOTTLE_INDEX_ID, BOW_FIELD_ID, CHEST_PARTS, CRYSTAL_FIELD_ID, DEATHS_FIELD,
  EMPTY_BOTTLE, ENDING_CHECK_ID, GEAR_GROUPS, HEALTH_CAPACITY_ID, HEALTH_ID, HEART, HEART_CONTAINER_RECEIVE_IDS, HEART_PIECES_ID,
  HEART_PIECE_RECEIVE_ID, HELD_ARROWS, HELD_BOMBS, IDENTITY_GROUPS, INTRO_CHECK_IDS, LADDER_FIELDS, LOADOUT_NAME_KEY, MIRROR_FIELD_ID,
  MIRROR_HELD, NEW_FILE,
  PENDANT_FIELD_ID, PIECES_PER_HEART, PLACEHOLDER_NAME, PRESET_LABEL_KEY, PRESET_NAME_KEY, PRE_RESCUE_CHECK_IDS,
  RESCUE_CHECK_ID, SILENT_REFUSALS, SIMPLE_FIELDS, SWORD_AND_SHIELD, SWORD_AND_SHIELD_RECEIVE_ID, VALUE_FIELDS,
};
