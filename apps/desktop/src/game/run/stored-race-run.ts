/* @layer bridge-wasm @kind logic */
import { indexWithRun } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import { runData } from '../../storage/run-data';

const loadRaceRun = async (profileId: string): Promise<RunRecord | null> => {
  const { runs } = await runData.loadIndex(profileId);
  const known = runs.find(({ race }) => race !== undefined);
  return known === undefined ? null : runData.load(profileId, known.id);
};

const saveRaceRun = async (profileId: string, run: RunRecord): Promise<void> => {
  await runData.save(profileId, run);
  await runData.saveIndex(profileId, indexWithRun(await runData.loadIndex(profileId), run, Date.now()));
};

const storedRaceRun = { load: loadRaceRun, save: saveRaceRun };

export { storedRaceRun };
