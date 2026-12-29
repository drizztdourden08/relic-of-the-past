/* @layer shared-game-data @kind constants */
import type { DungeonMap, DungeonMapKey, InteriorMaps, WorldMap } from './maps.type';

const MAP_SCREEN_CELLS = 64;

const MAP_FLOOR_ROOMS = 5;

const DUNGEON_MAP_KEYS: readonly DungeonMapKey[] = [
  'sewers', 'hyrule-castle', 'eastern-palace', 'desert-palace', 'castle-tower', 'swamp-palace', 'palace-of-darkness',
  'misery-mire', 'skull-woods', 'ice-palace', 'tower-of-hera', 'thieves-town', 'turtle-rock', 'ganons-tower', 'four-sword',
];

const FOUR_SWORD_FIRST_ROOM = 0x200;

const DUNGEON_MAP_FILES = import.meta.glob<DungeonMap>('../../../data/maps/dungeons/*.json', { import: 'default' });

const INTERIOR_MAP_FILES = import.meta.glob<InteriorMaps>('../../../data/maps/interiors.json', { import: 'default' });

const WORLD_MAP_FILES = import.meta.glob<WorldMap>('../../../data/maps/world-*.json', { import: 'default' });

export {
  DUNGEON_MAP_FILES, DUNGEON_MAP_KEYS, FOUR_SWORD_FIRST_ROOM, INTERIOR_MAP_FILES, MAP_FLOOR_ROOMS, MAP_SCREEN_CELLS,
  WORLD_MAP_FILES,
};
