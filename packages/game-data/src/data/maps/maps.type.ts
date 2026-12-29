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

/** A room of a dungeon, with its place in the grid of 5 by 5 rooms of its floor. */
interface DungeonMapRoom extends MapRoom {
  /** Index into `floors`. */
  floor: number;
  cell: readonly [column: number, row: number];
}

interface DungeonMap {
  key: DungeonMapKey;
  dungeon: DungeonId | null;
  /** The game's own number of the dungeon, always even. */
  palaceIndex: number;
  /** From the lowest to the highest: `B1`, `1F`. The Palace of the Four Sword has names of its own. */
  floors: readonly string[];
  bossRoom: number | null;
  entrances: readonly (MapEntrance & { room: number })[];
  /** By room index. */
  rooms: Readonly<Record<number, DungeonMapRoom>>;
}

interface InteriorMapRoom extends MapRoom {
  entrances: readonly MapEntrance[];
}

interface InteriorMaps {
  /** By room index. */
  rooms: Readonly<Record<number, InteriorMapRoom>>;
}

/** An entrance or a hole of the outdoors and the room it leads to. */
interface OutdoorEntrance extends MapEntrance {
  room: number;
  shows?: RevealRule;
}

/** `to` is the outdoor area with the other end. */
interface Whirlpool {
  at: MapCell;
  to: number;
}

interface OutdoorMapScreen {
  /** The outdoor area this screen belongs to; a large area has four screens. */
  area: number;
  rows: MapRows;
  entrances: readonly OutdoorEntrance[];
  holes: readonly OutdoorEntrance[];
  whirlpools?: readonly Whirlpool[];
  hidden: readonly (MapHidden & { at: MapCell })[];
}

interface WorldMap {
  world: WorldMapKey;
  /** By outdoor screen index: 0 to 63, 64 to 127, or the special areas from 128. Eight screens make a row. */
  screens: Readonly<Record<number, OutdoorMapScreen>>;
}

export type {
  DungeonMap, DungeonMapKey, DungeonMapRoom, InteriorMapRoom, InteriorMaps, OutdoorEntrance, OutdoorMapScreen,
  Whirlpool, WorldMap, WorldMapKey,
};
