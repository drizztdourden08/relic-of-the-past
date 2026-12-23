/* @layer bridge-wasm @kind types */
import type { GridPos, ReachState } from '@rotp/game-core';
import type { WalkDirection } from './hand-play.type';

interface StandQuery {
  reachable: readonly ReachState[][];
  distances: Uint16Array;
  tile: GridPos;
  walk: WalkDirection;
}

export type { StandQuery };
