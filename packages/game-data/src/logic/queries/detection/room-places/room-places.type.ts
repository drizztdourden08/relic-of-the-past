/* @layer shared-logic @kind types */
type TilePart = readonly [left: number, top: number, right: number, bottom: number];

interface Tile {
  x: number;
  y: number;
}

interface RoomPlace {
  screenId: string;
  part?: TilePart;
  door?: number;
}

interface RoomSpot {
  roomIndex: number;
  linkX?: number;
  linkY?: number;
  doorArea?: number;
}

export type { RoomPlace, RoomSpot, Tile, TilePart };
