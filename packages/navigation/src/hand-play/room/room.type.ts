/* @layer bridge-wasm @kind types */
import type { WorldPoint } from '../hand-play.type';

interface FloorSwitch {
  position: WorldPoint;
  under: string | null;
}

interface RoomFacts {
  tags: readonly number[];
  switches: readonly FloorSwitch[];
}

export type { FloorSwitch, RoomFacts };
