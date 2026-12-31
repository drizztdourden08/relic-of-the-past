/* @layer bridge-wasm @kind types */
import type { WorldPoint } from '../hand-play.type';

interface FloorSwitch {
  position: WorldPoint;
  under: string | null;
}

interface RoomTorch {
  position: WorldPoint;
  framesLeft: number;
}

interface RoomFacts {
  smallKeys: number;
  hasBigKey: boolean;
  hasBombs: boolean;
  hasSword: boolean;
  tags: readonly number[];
  switches: readonly FloorSwitch[];
  pitRoom: number | null;
  weights: readonly WorldPoint[];
  shelves: readonly WorldPoint[];
  torches: readonly RoomTorch[];
  torchFrames: number;
}

export type { FloorSwitch, RoomFacts, RoomTorch };
