/* @layer renderer-lib @kind types */
import type { WalkField } from '@rotp/game-core';
import type { Possessions } from '@rotp/navigation';
import type { PathOrder } from './path-guide.type';

interface PathHouse extends Required<Pick<Possessions, 'asLink' | 'bird' | 'layout'>> {
  palace: number | null;
}

interface StandReading {
  field: WalkField;
  order: Omit<PathOrder, 'target'>;
}

export type { PathHouse, StandReading };
