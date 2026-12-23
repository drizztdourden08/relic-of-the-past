/* @layer bridge-wasm @kind types */
import type { GridPos } from '@rotp/game-core';
import type { StandSpot, WalkDirection } from './hand-play.type';

interface ExitPlace {
  tile: GridPos;
  walk: WalkDirection;
  stand: StandSpot | null;
}

export type { ExitPlace };
