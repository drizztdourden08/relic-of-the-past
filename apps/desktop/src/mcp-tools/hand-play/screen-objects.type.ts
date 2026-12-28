/* @layer renderer-app @kind types */
import type { WalkDirection } from '@rotp/navigation';
import type { GridPos, Point, WalkFloor } from '@rotp/game-core';
import type { FloorSpot } from './hand-play.type';

interface ObjectKind {
  kind: string;
  size: number;
  needs: string | null;
}

type KindAt = (tile: GridPos) => ObjectKind | null;

interface FoundObject {
  tile: GridPos;
  found: ObjectKind;
}

interface FloorObject extends FoundObject {
  floor: WalkFloor;
}

interface ObjectSide {
  face: WalkDirection;
  position: Point;
}

interface ScreenObject extends FloorSpot, ObjectKind {
  sides: ObjectSide[];
}

export type { FloorObject, FoundObject, KindAt, ObjectKind, ObjectSide, ScreenObject };
