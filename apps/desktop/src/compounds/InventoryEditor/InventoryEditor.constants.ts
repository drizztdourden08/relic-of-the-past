/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ABILITY_GRID } from '@app/compounds/PauseAbilitiesPanel/PauseAbilitiesPanel.constants';
import type { DungeonItem, GearKey, GearSlot, SlotName } from './InventoryEditor.type';

const ITEMS_TILES_WIDE = 21;
const SNES_TILE = 8;

const BOOK_SLOT_INDEX = 14;
const BOTTLE_SLOT_INDEX = 15;
const EMPTY_BOTTLE = 2;

const ITEM_GRID = { cols: 17, rows: 13, gridCols: 5, gridRows: 4, top: 1, left: 2 };
const ITEM_SLOT_COUNT = ITEM_GRID.gridCols * ITEM_GRID.gridRows;

const EQUIP_PANEL = { cols: 8, rows: 7, itemRow: 1, ruleRow: 3, labelRow: 4, bottomRow: 5 };
const EQUIP_COLUMNS = { sword: 0, shield: 3, armor: 6 };
const DUNGEON_ITEM_COLUMNS = { map: 0, compass: 3, bigKey: 6 };
const DUNGEON_BIT_TOP = 0x8000;
const HEART_PIECE_COLUMN = 3;
const HEART_PIECE_MAX = 3;

const PROGRESS_PANEL = { cols: 7, rows: 7 };
const PENDANT_SPOTS = [
  { bit: 4, x: 2.5, y: 2, variant: 'green', name: msg('views-cheats:item.pendant-courage') },
  { bit: 2, x: 0.5, y: 5, variant: 'blue', name: msg('views-cheats:item.pendant-wisdom') },
  { bit: 1, x: 4.5, y: 5, variant: 'red', name: msg('views-cheats:item.pendant-power') },
] as const;
const CRYSTAL_SPOTS = [
  { x: 1.5, y: 2 }, { x: 3.5, y: 2 },
  { x: 0.5, y: 4 }, { x: 2.5, y: 4 }, { x: 4.5, y: 4 },
  { x: 1.5, y: 6 }, { x: 3.5, y: 6 },
];
const CRYSTALS_FROM_PROGRESS = 3;

const ABILITY_PANEL = { cols: 17, rows: 7, textTop: 2 / 3, textWidth: 16.7, textRows: 4, slotRow: 5, left: 2, width: 14 };
const ABILITY_WORDS = ABILITY_GRID;
const ABILITY_ORDER: readonly GearKey[] = ['boots', 'gloves', 'flippers', 'moonPearl'];
const ABILITY_FLAG_LIFT = 0x80;
const ABILITY_FLAG_READ_TALK = 0x60;
const ABILITY_FLAG_PULL = 0x08;
const ABILITY_FLAG_RUN = 0x04;
const ABILITY_FLAG_SWIM = 0x02;

const ALWAYS_WORN: GearKey = 'armor';

const GEAR: GearSlot[] = [
  { gear: 'sword', col: EQUIP_COLUMNS.sword },
  { gear: 'shield', col: EQUIP_COLUMNS.shield },
  { gear: 'armor', col: EQUIP_COLUMNS.armor },
];

const DUNGEON_ITEMS: DungeonItem[] = [
  { kind: 'map', type: 'dungeonMap', col: DUNGEON_ITEM_COLUMNS.map, label: msg('views-cheats:dungeon.map') },
  { kind: 'compass', type: 'compass', col: DUNGEON_ITEM_COLUMNS.compass, label: msg('views-cheats:dungeon.compass') },
  { kind: 'bigKey', type: 'bigKey', col: DUNGEON_ITEM_COLUMNS.bigKey, label: msg('views-cheats:dungeon.big-key') },
];

const EMPTY_NAME: SlotName = { lines: [''], sprite: null, owned: false };

const NO_MARKS: ReadonlySet<number> = new Set();

export {
  ABILITY_FLAG_LIFT, ABILITY_FLAG_PULL, ABILITY_FLAG_READ_TALK, ABILITY_FLAG_RUN, ABILITY_FLAG_SWIM, ABILITY_ORDER, ABILITY_PANEL,
  ABILITY_WORDS, ALWAYS_WORN, BOOK_SLOT_INDEX, BOTTLE_SLOT_INDEX, CRYSTAL_SPOTS, CRYSTALS_FROM_PROGRESS, DUNGEON_BIT_TOP, DUNGEON_ITEMS,
  EMPTY_BOTTLE, EMPTY_NAME, EQUIP_PANEL, GEAR, HEART_PIECE_COLUMN, HEART_PIECE_MAX, ITEM_GRID, ITEM_SLOT_COUNT, ITEMS_TILES_WIDE,
  NO_MARKS, PENDANT_SPOTS, PROGRESS_PANEL, SNES_TILE,
};
