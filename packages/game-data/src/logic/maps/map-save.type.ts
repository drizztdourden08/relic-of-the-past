/* @layer shared-game @kind types */
import type { SeenKind } from '../../data';

/** What the player holds of the dungeon a room belongs to. Houses and caves have none of it. */
interface MapItems {
  map: boolean;
  compass: boolean;
  bigKey: boolean;
}

/** The facts of a file the maps depend on, as questions, so a rule never reads an address. */
interface MapSave {
  /** The save word of a room: visited quarters in bits 0 to 3, chests from bit 4, doors from bit 15 down. */
  roomWord: (room: number) => number;
  /** The event byte of an outdoor area. */
  areaFlags: (area: number) => number;
  isScreenVisited: (screen: number) => boolean;
  /** Whether the game has shown this in that room once. */
  isSeen: (kind: SeenKind, room: number) => boolean;
}

export type { MapItems, MapSave };
