/* @layer bridge-wasm @kind logic */
import type { ReachState } from '@rotp/game-core';
import { GRID } from './hand-play.constants';

const isReached = (reachable: readonly ReachState[][], row: number, col: number): boolean =>
  row >= 0 && row < GRID && col >= 0 && col < GRID && (reachable[row]?.[col] ?? 0) > 0;

export { isReached };
