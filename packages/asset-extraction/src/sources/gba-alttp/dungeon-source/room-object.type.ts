/* @layer shared-asset-extraction @kind types */
type GbaRoomObject = {
  layer: number;
  subtype: number;
  id: number;
  x: number;
  y: number;
};

type GbaRoomObjectList = {
  floor: number;
  layout: number;
  objects: GbaRoomObject[];
};

export type { GbaRoomObject, GbaRoomObjectList };
