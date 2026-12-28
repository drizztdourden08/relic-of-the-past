/* @layer bridge-wasm @kind constants */
import { SHARED_SLOT } from '@rotp/game-data';

const INVENTORY_BYTE_ORDER = [
  'bow', 'boomerang', 'hookshot', 'bombs', 'mushroom', 'fireRod', 'iceRod', 'bombos', 'ether', 'quake', 'lamp', 'hammer', 'flute',
  'bugNet', 'book', 'somaria', 'byrna', 'cape', 'mirror', 'gloves', 'boots', 'flippers', 'moonPearl', 'sword', 'shield', 'armor',
  'bottle1', 'bottle2', 'bottle3', 'bottle4', 'pendants', 'crystals', 'heartPieces', 'healthCapacity', 'bigKeysLow', 'bigKeysHigh',
  'bombCapacity', 'bombsEverHeld', 'swordAtSmiths', 'mushroomHeld', 'sharedSlots',
] as const;

const SHARED_ITEMS = [
  { slot: 'boomerang', bit: SHARED_SLOT.blueBoomerang, value: 1 },
  { slot: 'boomerang', bit: SHARED_SLOT.redBoomerang, value: 2 },
  { slot: 'flute', bit: SHARED_SLOT.shovel, value: 1 },
  { slot: 'flute', bit: SHARED_SLOT.flute, value: 2 },
  { slot: 'flute', bit: SHARED_SLOT.fluteAwake, value: 3 },
  { slot: 'mushroom', bit: SHARED_SLOT.powder, value: 2 },
] as const;

const BYTE_BITS = 8;

const MUSHROOM_SLOT_VALUE = 1;
const SWORD_AT_THE_SMITHS = 255;
const SWORD_KEPT = 0x80;
const SWORD_KEPT_UNRECORDED = 1;
const TOP_FLUTE_VALUE = 3;
const UPGRADED_MIRROR_VALUE = 2;

export {
  BYTE_BITS, INVENTORY_BYTE_ORDER, MUSHROOM_SLOT_VALUE, SHARED_ITEMS, SWORD_AT_THE_SMITHS, SWORD_KEPT, SWORD_KEPT_UNRECORDED,
  TOP_FLUTE_VALUE, UPGRADED_MIRROR_VALUE,
};
