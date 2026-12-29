/* @layer shared-asset-extraction @kind types */
import type { NativeDungeonLayer } from '../../dungeon/model';

type CellArrays = Pick<NativeDungeonLayer, 'collision' | 'gbaWords' | 'snesWords'>;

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

export type { CellArrays, CellBlock, CellPosition, PlacedObject, RoomPatch, SideChamber, TypedPosition };
