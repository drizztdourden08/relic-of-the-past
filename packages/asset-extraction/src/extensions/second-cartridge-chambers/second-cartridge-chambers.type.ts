/* @layer shared-asset-extraction @kind types */

interface CellPosition {
  x: number;
  y: number;
}

interface CellBlock extends CellPosition {
  width: number;
  height: number;
}

interface RoomPatch {
  room: number;
  from: CellBlock;
  to: CellPosition;
}

interface TypedPosition extends CellPosition {
  type: number;
}

interface SideChamber {
  id: number;
  origin: CellPosition;
  header: readonly number[];
  patches: readonly RoomPatch[];
  entities: readonly TypedPosition[];
  pots: readonly TypedPosition[];
  torches: readonly CellPosition[];
  chest: CellPosition;
  chestItem: number;
  doors: readonly number[];
}

interface PlacedObject extends CellPosition {
  id: number;
}

export type { CellBlock, CellPosition, PlacedObject, RoomPatch, SideChamber, TypedPosition };
