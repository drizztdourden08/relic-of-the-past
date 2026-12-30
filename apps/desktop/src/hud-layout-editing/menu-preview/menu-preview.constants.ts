/* @layer renderer-components @kind constants */
import type { GameUIState } from '@rotp/game-data';
import type { PlacedLayout } from '@app/views/HudLayoutView/HudLayoutView.type';

const EVERYTHING_WORN: Omit<GameUIState['equipment'], 'armor' | 'sword'> = {
  swordAtSmiths: 0, shield: 2, gloves: 1, boots: 1, flippers: 1, moonPearl: 1, abilityFlags: 0, heartPieces: 2,
};
const NOTHING_WORN: typeof EVERYTHING_WORN = {
  swordAtSmiths: 0, shield: 0, gloves: 0, boots: 0, flippers: 0, moonPearl: 0, abilityFlags: 0, heartPieces: 0,
};

const QUEST_UNDER_WAY: GameUIState['dungeonProgress'] = {
  pendants: 0b111, crystals: 0b0010011, maps: 0, compasses: 0, bigKeys: 0,
};
const QUEST_AHEAD: GameUIState['dungeonProgress'] = { pendants: 0, crystals: 0, maps: 0, compasses: 0, bigKeys: 0 };

const SAMPLE_PALACE = 4;
const SAMPLE_FILE = 1;
const SAMPLE_ACTIVE_ITEM = 1;
const SAMPLE_ACQUIRED: readonly string[] = [
  'lamp', 'boomerang', 'bow', 'bombs', 'bottle-1', 'bug-net', 'mushroom', 'magic-powder', 'book', 'mirror', 'bombos',
  'hookshot', 'hammer', 'shovel', 'flute', 'bottle-2', 'ice-rod', 'cape', 'ether', 'fire-rod', 'bottle-3', 'somaria',
  'quake', 'byrna', 'bottle-4',
];
const SAMPLE_PLAY_MINUTES = 754;
const SIDE_POSITIONS: readonly string[] = ['LEFT_SHOULDER', 'RIGHT_SHOULDER', 'LEFT_TRIGGER', 'RIGHT_TRIGGER'];
const TOP_SHIELD = 3;
const TOP_GLOVES = 2;

const MENU_ROOT = 'menu.';
const QUICK_ROOT = 'quick.';
const FILES_ROOT = 'files.';

const NOTHING_PLACED: PlacedLayout = { all: [], buttons: [], rest: [], bands: [], bounds: null };

export {
  EVERYTHING_WORN, FILES_ROOT, MENU_ROOT, NOTHING_PLACED, NOTHING_WORN, QUEST_AHEAD, QUEST_UNDER_WAY, QUICK_ROOT, SAMPLE_ACQUIRED,
  SAMPLE_ACTIVE_ITEM, SAMPLE_FILE, SAMPLE_PALACE, SAMPLE_PLAY_MINUTES, SIDE_POSITIONS, TOP_GLOVES,
  TOP_SHIELD,
};
