/* @layer bridge-wasm @kind types */
import type { GridPos } from '@rotp/game-core';
import type { EdgeName } from '../../simulator/exit-order';
import type { WalkDirection } from '../hand-play.type';

interface DoorFront {
  tile: GridPos;
  walk: WalkDirection;
  side: EdgeName;
  axis: 'row' | 'col';
  along: number;
  depth: number;
}

export type { DoorFront };
