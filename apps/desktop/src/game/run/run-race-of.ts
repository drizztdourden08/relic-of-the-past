/* @layer bridge-wasm @kind logic */
import { raceCode } from '@rotp/run-record';
import type { RaceSetup, RunRace } from '@rotp/run-record';

const runRaceOf = (race: RaceSetup): RunRace => ({ name: race.name, code: raceCode(race), pauseStops: race.allow.pause });

export { runRaceOf };
