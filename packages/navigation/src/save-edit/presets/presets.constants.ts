/* @layer bridge-wasm @kind constants */
import type { LADDERS, SIMPLE } from '../../tracker/item-ids';
import type { CheckId } from '@rotp/game-data';
import type { WriteRefusal } from '../writers';
import type { FileState, ItemGrant, LoadoutId, PresetTarget } from './preset.type';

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

/** The field of each tiered piece of gear, and how much one tier adds to it. The bow counts in twos: a held bow with arrows. */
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

const PALACE_STEP = 2;

/** The sword and shield the uncle hands over as one item. */
const SWORD_AND_SHIELD_RECEIVE_ID = 0;
const SWORD_AND_SHIELD: ItemGrant = { sets: [['equip.sword', 1], ['equip.shield', 1]] };

/** The rescue of the princess: the rain stops and the land opens. Its dungeon is the one a run starts in. */
const RESCUE_CHECK_ID: CheckId = 'check-004';
/** What the game holds once the rescue is over, in story order: the uncle found, the house left, the princess safe. */
const INTRO_CHECK_IDS: readonly CheckId[] = ['check-002', 'check-300', RESCUE_CHECK_ID];

/** Events a run can still be standing before when the rescue has not happened. */
const PRE_RESCUE_CHECK_IDS: readonly CheckId[] = ['check-001', ...INTRO_CHECK_IDS];

/** Refusals that are no news: a fact the game works out by itself, and a shop or pond slot a preset never buys. */
const SILENT_REFUSALS: readonly WriteRefusal[] = ['derived', 'shop-or-pond'];

const DUNGEON_PARTS = [['bigKey', 'big-key'], ['map', 'map'], ['compass', 'compass']] as const;

const GEAR_GROUPS: readonly string[] = ['inventory', 'equipment'];

/** The groups a new game keeps from the file it replaces: its name, marker and checksum. */
const IDENTITY_GROUPS: readonly string[] = ['managed'];

const DEATHS_FIELD = /^dungeon\.\d+\.deaths$/;

/** A name the new game is built with before the file's own name is copied over it. */
const PLACEHOLDER_NAME = 'LINK';

const NEW_FILE: FileState = { inventory: new Set(), completed: new Set() };

export {
  ARROWS_FIELD_ID, BOMBS_FIELD_ID, BOTTLE_FIELD_IDS, BOTTLE_INDEX_ID, BOW_FIELD_ID, CRYSTAL_FIELD_ID, DEATHS_FIELD, DUNGEON_PARTS,
  EMPTY_BOTTLE, GEAR_GROUPS, HEALTH_CAPACITY_ID, HEALTH_ID, HEART, HEART_CONTAINER_RECEIVE_IDS, HEART_PIECES_ID, HEART_PIECE_RECEIVE_ID,
  HELD_ARROWS, HELD_BOMBS, IDENTITY_GROUPS, INTRO_CHECK_IDS, LADDER_FIELDS, LOADOUT_NAME_KEY, MIRROR_FIELD_ID, MIRROR_HELD, NEW_FILE,
  PALACE_STEP, PENDANT_FIELD_ID, PIECES_PER_HEART, PLACEHOLDER_NAME, PRESET_LABEL_KEY, PRESET_NAME_KEY, PRE_RESCUE_CHECK_IDS,
  RESCUE_CHECK_ID, SILENT_REFUSALS, SIMPLE_FIELDS, SWORD_AND_SHIELD, SWORD_AND_SHIELD_RECEIVE_ID, VALUE_FIELDS,
};
