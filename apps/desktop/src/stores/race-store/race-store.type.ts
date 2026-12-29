/* @layer renderer-stores @kind types */
import type { RaceMismatch } from '@rotp/run-record';

type RaceHoldPhase = 'none' | 'checking' | 'ready' | 'countdown';

interface RaceStore {
  phase: RaceHoldPhase;
  startsAt: number | null;
  mismatch: readonly RaceMismatch[];
}

export type { RaceStore };
