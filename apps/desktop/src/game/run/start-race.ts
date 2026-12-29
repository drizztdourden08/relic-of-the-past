/* @layer bridge-wasm @kind logic */
import { RACE_COUNTDOWN_MS } from '@rotp/run-record';
import { runJobNow } from './run-job-now';
import { startRaceAt } from './start-race-at';

const startRace = (): void => {
  runJobNow((at) => startRaceAt(at + RACE_COUNTDOWN_MS));
};

export { startRace };
