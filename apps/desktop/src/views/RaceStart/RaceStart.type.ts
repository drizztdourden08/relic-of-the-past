/* @layer renderer-components @kind types */
import type { RaceMismatch } from '@rotp/run-record';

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

export type { RaceCountdownCardProps, RaceReadyCardProps };
