/* @layer bridge-wasm @kind types */
import type { GridPos, ReachState } from '@rotp/game-core';
import type { StandTest, WalkDirection } from './hand-play.type';

interface StandQuery {
  standTests: readonly StandTest[];
  reachable: readonly ReachState[][];
  distances: Uint16Array;
  tile: GridPos;
  backs: readonly number[];
  sides?: readonly number[];
  walk: WalkDirection;
}

export type { StandQuery };
