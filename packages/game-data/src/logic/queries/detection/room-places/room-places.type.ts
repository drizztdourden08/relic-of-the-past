/* @layer shared-logic @kind types */
type TilePart = readonly [left: number, top: number, right: number, bottom: number];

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

export type { RoomPlace, RoomSpot, TilePart };
