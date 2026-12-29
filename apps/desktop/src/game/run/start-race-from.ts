/* @layer bridge-wasm @kind logic */
import { runJobNow } from './run-job-now';
import { startRaceAt } from './start-race-at';

const startRaceFrom = (startsAt: number): void => {
  runJobNow(() => startRaceAt(Math.round(startsAt)));
};

export { startRaceFrom };
