/* @layer shared-game-data @kind types */
import type { RoomLightKind, RoomLightWay } from '../room-lights';

interface LampDrawing {
  id: string;
  kind: Extract<RoomLightKind, 'wall-lamp' | 'torch'>;
  faces: RoomLightWay;
  cols: number;
  rows: number;
  flame: [x: number, y: number];
  above: number;
  words: number[];
}

type AddedLampRow = [drawing: number, left: number, top: number];

interface AddedLampFile {
  version: number;
  drawings: LampDrawing[];
  rooms: Record<string, AddedLampRow[] | undefined>;
}

interface AddedLamp {
  kind: LampDrawing['kind'];
  faces: RoomLightWay;
  x: number;
  y: number;
  left: number;
  top: number;
  width: number;
  height: number;
  above: number;
  words: number[][];
}

export type { AddedLamp, AddedLampFile, AddedLampRow, LampDrawing };
