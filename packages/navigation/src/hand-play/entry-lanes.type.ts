/* @layer bridge-wasm @kind types */
import type { EntranceGate } from './exit-place.type';
import type { WalkDirection } from './hand-play.type';

interface EntryLane {
  walk: WalkDirection;
  side: number;
  gate: number;
}

interface OpenLane {
  walk: WalkDirection;
  side: number;
  backs: readonly number[];
  gate: EntranceGate;
}

export type { EntryLane, OpenLane };
