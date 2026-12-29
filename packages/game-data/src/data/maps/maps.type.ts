/* @layer shared-game-data @kind types */
import type { DungeonId } from '../types';
import type { MapHidden, RevealRule } from './map-rule.type';
import type { MapEntrance, MapRoom } from './map-room.type';
import type { MapCell, MapRows } from './map-sign.type';

type DungeonMapKey =
  | 'sewers' | 'hyrule-castle' | 'eastern-palace' | 'desert-palace' | 'castle-tower' | 'swamp-palace'
  | 'palace-of-darkness' | 'misery-mire' | 'skull-woods' | 'ice-palace' | 'tower-of-hera' | 'thieves-town'
  | 'turtle-rock' | 'ganons-tower' | 'four-sword';

type WorldMapKey = 'light' | 'dark' | 'special';

interface DungeonMapRoom extends MapRoom {
  floor: number;
  cell: readonly [column: number, row: number];
}

interface DungeonMap {
  key: DungeonMapKey;
  dungeon: DungeonId | null;
  palaceIndex: number;
  floors: readonly string[];
  bossRoom: number | null;
  entrances: readonly (MapEntrance & { room: number })[];
  rooms: Readonly<Record<number, DungeonMapRoom>>;
}

interface InteriorMapRoom extends MapRoom {
  entrances: readonly MapEntrance[];
}

interface InteriorMaps {
  rooms: Readonly<Record<number, InteriorMapRoom>>;
}

interface OutdoorEntrance extends MapEntrance {
  room: number;
  shows?: RevealRule;
}

interface Whirlpool {
  at: MapCell;
  to: number;
}

interface OutdoorMapScreen {
  area: number;
  rows: MapRows;
  entrances: readonly OutdoorEntrance[];
  holes: readonly OutdoorEntrance[];
  whirlpools?: readonly Whirlpool[];
  hidden: readonly (MapHidden & { at: MapCell })[];
}

interface WorldMap {
  world: WorldMapKey;
  screens: Readonly<Record<number, OutdoorMapScreen>>;
}

export type {
  DungeonMap, DungeonMapKey, DungeonMapRoom, InteriorMapRoom, InteriorMaps, OutdoorEntrance, OutdoorMapScreen,
  Whirlpool, WorldMap, WorldMapKey,
};
