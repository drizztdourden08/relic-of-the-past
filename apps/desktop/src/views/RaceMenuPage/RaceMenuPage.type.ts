/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { RaceSetup, RunRecord } from '@rotp/run-record';

type RaceState = 'waiting' | 'countdown' | 'playing' | 'break' | 'finished' | 'given-up';

interface RaceMenuPageProps {
  players?: ReactNode;
}

interface RaceClock {
  state: RaceState;
  realMs: number;
}

interface RaceFactsProps {
  race: RaceSetup;
  run: RunRecord | null;
  state: RaceState;
}

interface RaceActionsProps {
  race: RaceSetup;
  run: RunRecord | null;
  onForfeit: () => void;
}

export type { RaceActionsProps, RaceClock, RaceFactsProps, RaceMenuPageProps, RaceState };
