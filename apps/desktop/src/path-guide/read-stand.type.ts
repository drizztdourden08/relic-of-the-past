/* @layer renderer-lib @kind types */
import type { WalkField } from '@rotp/game-core';
import type { PathOrder } from './path-guide.type';

interface PathHouse {
  palace: number | null;
  asLink: boolean;
}

interface StandReading {
  field: WalkField;
  order: Omit<PathOrder, 'target'>;
}

export type { PathHouse, StandReading };
