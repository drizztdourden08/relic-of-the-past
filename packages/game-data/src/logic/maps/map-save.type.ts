/* @layer shared-game @kind types */
import type { SeenKind } from '../../data';

interface MapItems {
  map: boolean;
  compass: boolean;
  bigKey: boolean;
}

interface MapSave {
  roomWord: (room: number) => number;
  areaFlags: (area: number) => number;
  isScreenVisited: (screen: number) => boolean;
  isSeen: (kind: SeenKind, room: number) => boolean;
}

export type { MapItems, MapSave };
