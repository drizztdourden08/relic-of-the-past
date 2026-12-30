/* @layer renderer-lib @kind types */
import type { WalkField } from '@rotp/game-core';
import type { PathOrder } from './path-guide.type';

interface StandReading {
  field: WalkField;
  order: Omit<PathOrder, 'target' | 'cells'>;
}

export type { StandReading };
