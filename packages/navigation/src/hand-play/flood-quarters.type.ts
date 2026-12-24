/* @layer bridge-wasm @kind types */
import type { GridPos } from '@rotp/game-core';
import type { TileReq } from '@rotp/game-data';
import type { SpotTest } from './hand-play.type';

interface QuarterQuery {
  own: number;
  others: readonly number[];
  start: GridPos;
  items: TileReq[];
  canStand: SpotTest;
}

export type { QuarterQuery };
