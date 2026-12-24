/* @layer bridge-wasm @kind constants */
const INVENTORY_BYTE_ORDER = [
  'bow', 'boomerang', 'hookshot', 'bombs', 'mushroom', 'fireRod', 'iceRod', 'bombos', 'ether', 'quake', 'lamp', 'hammer', 'flute',
  'bugNet', 'book', 'somaria', 'byrna', 'cape', 'mirror', 'gloves', 'boots', 'flippers', 'moonPearl', 'sword', 'shield', 'armor',
  'bottle1', 'bottle2', 'bottle3', 'bottle4', 'pendants', 'crystals', 'heartPieces', 'healthCapacity', 'bigKeysLow', 'bigKeysHigh',
  'bombCapacity', 'bombsEverHeld', 'swordAtSmiths', 'mushroomHeld',
] as const;

const BYTE_BITS = 8;

const MUSHROOM_SLOT_VALUE = 1;
const SWORD_AT_THE_SMITHS = 255;
const SWORD_KEPT = 0x80;
const SWORD_KEPT_UNRECORDED = 1;
const TOP_FLUTE_VALUE = 3;
const UPGRADED_MIRROR_VALUE = 2;

export {
  BYTE_BITS, INVENTORY_BYTE_ORDER, MUSHROOM_SLOT_VALUE, SWORD_AT_THE_SMITHS, SWORD_KEPT, SWORD_KEPT_UNRECORDED, TOP_FLUTE_VALUE,
  UPGRADED_MIRROR_VALUE,
};
