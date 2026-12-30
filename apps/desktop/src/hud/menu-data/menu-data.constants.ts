/* @layer renderer-hud @kind constants */
import type { GearLadder } from './menu-data.type';

const ITEM_IDS: readonly string[] = [
  'bow', 'boomerang', 'hookshot', 'bombs', 'magic-powder', 'fire-rod', 'ice-rod', 'bombos', 'ether', 'quake',
  'lamp', 'hammer', 'flute', 'bug-net', 'book', 'shovel', 'somaria', 'byrna', 'cape', 'mirror',
  'bottle-1', 'bottle-2', 'bottle-3', 'bottle-4',
];

const BOW_ITEM = 1;
const BOOMERANG_ITEM = 2;
const BOMB_ITEM = 4;
const POWDER_ITEM = 5;
const MUSHROOM = 'mushroom';
const MUSHROOM_VALUE = 1;
const MUSHROOM_RECORD = 'item-042';
const POWDER_RECORD = 'item-014';
const FIRST_MEDALLION = 8;
const LAST_MEDALLION = 10;
const FIRST_BOTTLE = 21;

const GEAR_LADDERS: readonly GearLadder[] = [
  { kind: 'sword', list: 'swords', entry: 'sword', firstTier: 1, takesOff: true },
  { kind: 'shield', list: 'shields', entry: 'shield', firstTier: 1, takesOff: true },
  { kind: 'mail', list: 'mails', entry: 'mail', firstTier: 0, takesOff: true },
  { kind: 'gloves', list: 'gloves', entry: 'glove', firstTier: 1 },
  { kind: 'bow', list: 'bows', entry: 'bow', firstTier: 0 },
  { kind: 'boomerang', list: 'boomerangs', entry: 'boomerang', firstTier: 1 },
];

const PENDANTS: readonly { color: string; bit: number }[] = [
  { color: 'green', bit: 4 }, { color: 'blue', bit: 2 }, { color: 'red', bit: 1 },
];
const EMPTY_PENDANT = 'pause-pendant-empty';

const CRYSTAL_DUNGEONS: readonly number[] = [11, 6, 10, 12, 7, 9, 8];
const FILLED_CRYSTAL = 'pause-crystal-filled';
const EMPTY_CRYSTAL = 'pause-crystal-empty';

const SWORD_PARTS: readonly string[] = ['green', 'red', 'blue', 'purple'];
const MISSING_SWORD_PART = 'palace-sword-missing';

const DUNGEON_ITEMS: readonly string[] = ['map', 'compass', 'big-key'];
const MAP_RECORD = 'item-052';
const NO_PALACE = 0xff;

const HEART = 8;
const HEARTS_MAX = 20;
const HEART_PIECES_MAX = 4;
const MINUTES_PER_HOUR = 60;

export {
  BOMB_ITEM, BOOMERANG_ITEM, BOW_ITEM, CRYSTAL_DUNGEONS, DUNGEON_ITEMS, EMPTY_CRYSTAL, EMPTY_PENDANT, FILLED_CRYSTAL, FIRST_BOTTLE,
  FIRST_MEDALLION, GEAR_LADDERS, HEART, HEARTS_MAX, HEART_PIECES_MAX, ITEM_IDS, LAST_MEDALLION, MAP_RECORD,
  MINUTES_PER_HOUR, MUSHROOM, MUSHROOM_RECORD, MUSHROOM_VALUE, NO_PALACE, PENDANTS, POWDER_ITEM, POWDER_RECORD,
  MISSING_SWORD_PART, SWORD_PARTS,
};
