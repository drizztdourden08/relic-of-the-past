/* @layer bridge-wasm @kind types */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { GroundKinds } from '../ground-kinds';
import type { GroundParts } from '../ground-surfaces';

interface FloorPicture {
  entries: Uint8Array;
  wall: number;
  floor: number;
  row: number;
}

interface FloorInks {
  floor: number;
  row: number;
  base: number;
  next: number;
  inks: readonly number[];
}

interface FloorMarks {
  kind: number;
  bytesOf: (ink: number) => readonly [role: number, pair: number, stone: number, land: number];
}

interface RoomPictures {
  cells: readonly FloorPicture[];
  inks: ReadonlyMap<number, FloorInks>;
}

interface RoomWanted {
  tiles: AreaTiles;
  parts: GroundParts;
}

type RoomDraft = GroundKinds & RoomPictures;

export type { FloorInks, FloorMarks, FloorPicture, RoomDraft, RoomPictures, RoomWanted };
