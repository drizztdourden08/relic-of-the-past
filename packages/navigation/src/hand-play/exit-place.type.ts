/* @layer bridge-wasm @kind types */
import type { GridPos } from '@rotp/game-core';
import type { StandSpot, WalkDirection } from './hand-play.type';

type EntranceGate = 'ready' | 'shut';

interface ExitPlace {
  tile: GridPos;
  walk: WalkDirection;
  stand: StandSpot | null;
  gate?: EntranceGate;
}

export type { EntranceGate, ExitPlace };
