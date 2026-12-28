/* @layer renderer-components @kind logic */
import { seedCardFacts } from '@rotp/run-record';
import type { RunRecord, SeedCardFacts } from '@rotp/run-record';

const seedOfRun = (run: RunRecord | null): SeedCardFacts | null => {
  if (run === null || run.setup.seed?.name === '') return null;
  return seedCardFacts(run.setup);
};

export { seedOfRun };
