/* @layer renderer-components @kind types */
import type { RaceMismatch, RaceSetup } from '@rotp/run-record';

interface RaceReadyCardProps {
  name: string;
  code: string;
  mismatch: readonly RaceMismatch[];
  madeWith: string;
  pauseStops: boolean;
  onReady: () => void;
  onCopy: () => void;
}

interface RaceCountdownCardProps {
  name: string;
  code: string;
  startsAt: number;
}

interface RaceWaitingProps {
  race: RaceSetup;
  code: string;
  mismatch: readonly RaceMismatch[];
  withOthers: boolean;
}

export type { RaceCountdownCardProps, RaceReadyCardProps, RaceWaitingProps };
