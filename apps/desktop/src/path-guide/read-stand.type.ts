/* @layer renderer-lib @kind types */
import type { RibbonPoint, WalkField } from '@rotp/game-core';
import type { Possessions } from '@rotp/navigation';
import type { PathOrder, PathReply } from './path-guide.type';

interface PathHouse extends Required<Pick<Possessions, 'asLink' | 'bird' | 'layout'>> {
  palace: number | null;
}

interface StandReading {
  field: WalkField;
  order: Omit<PathOrder, 'target'>;
}

interface LegTeller {
  show: (reply: PathReply, reading: StandReading, target: string, stopsAtHidden: boolean) => void;
  hasAppeared: (target: string | null) => boolean;
  walk: (feet: RibbonPoint, seconds: number) => void;
  leave: () => void;
}

export type { LegTeller, PathHouse, StandReading };
