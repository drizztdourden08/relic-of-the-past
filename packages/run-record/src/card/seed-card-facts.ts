/* @layer shared-run @kind logic */
import type { RunSetup } from '../record/run-record.type';
import type { SeedCardFacts } from './run-card.type';
import { seedCode } from '../code/seed-code';

const seedCardFacts = (setup: RunSetup): SeedCardFacts | null => {
  const { seed, options, app, romSha1 } = setup;
  const code = seedCode(setup);
  if (seed === null || code === null) return null;
  return { seed, seedCode: code, options, app, romSha1 };
};

export { seedCardFacts };
