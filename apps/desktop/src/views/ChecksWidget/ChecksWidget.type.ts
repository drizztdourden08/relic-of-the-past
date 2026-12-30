/* @layer renderer-widgets @kind types */
import type { TrackerHidesTo } from '@rotp/features';
import type { TrackerTells } from '@rotp/randomizer';

interface TellsChoice {
  allowed: TrackerTells;
  tells: TrackerTells;
  isLocked: boolean;
  hides: boolean;
  level: TrackerHidesTo;
  levels: readonly TrackerHidesTo[];
  onHides: (hides: boolean) => void;
  onLevel: (level: TrackerHidesTo) => void;
}

export type { TellsChoice };
