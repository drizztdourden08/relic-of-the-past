/* @layer bridge-wasm @kind types */
import type { WorldPoint } from '../hand-play.type';

interface FloorSwitch {
  position: WorldPoint;
  under: string | null;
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
}

export type { FloorSwitch, RoomFacts };
