/* @layer renderer-components @kind logic */
import { realMsAt } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import type { RaceClock, RaceState } from '../RaceMenuPage.type';

const stateOf = (run: RunRecord, now: number): RaceState => {
  if (run.status === 'finished' || run.status === 'given-up') return run.status;
  if (now < (run.sittings[0]?.from ?? now)) return 'countdown';
  return run.status === 'running' ? 'playing' : 'break';
};

const raceClockOf = (run: RunRecord | null, now: number): RaceClock =>
  (run === null ? { state: 'waiting', realMs: 0 } : { state: stateOf(run, now), realMs: realMsAt(run, now) });

export { raceClockOf };
