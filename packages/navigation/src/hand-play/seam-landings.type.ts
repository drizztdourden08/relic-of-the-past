/* @layer bridge-wasm @kind types */
import type { FloodFillResult, GridPos } from '@rotp/game-core';
import type { SpotTest } from './hand-play.type';

interface SeamLanding {
  screenIndex: number;
  tile: GridPos;
}

interface SeamQuery {
  from: number;
  quarters: readonly number[];
  transitions: FloodFillResult['transitions'];
  canStand: SpotTest;
}

export type { SeamLanding, SeamQuery };
