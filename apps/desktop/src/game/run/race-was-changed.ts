/* @layer bridge-wasm @kind logic */
import { raceCode } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import { raceMismatchHere } from '@app/game/race/race-mismatch-here';

const raceWasChanged = async ({ id, race, romFile }: Profile, run: RunRecord): Promise<boolean> => {
  if (race === undefined) return false;
  if (run.setup.race?.code !== raceCode(race)) return true;
  const mismatch = await raceMismatchHere(id, race, romFile);
  return mismatch.some((problem) => problem !== 'app');
};

export { raceWasChanged };
