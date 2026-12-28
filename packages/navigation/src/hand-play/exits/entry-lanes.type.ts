/* @layer bridge-wasm @kind types */
import type { WalkDirection } from '../hand-play.type';

type EntranceGate = 'ready' | 'shut';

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

export type { EntranceGate, EntryLane, OpenLane };
