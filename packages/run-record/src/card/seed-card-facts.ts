/* @layer shared-run @kind logic */
import type { SeedCardFacts, SeedSetup } from './run-card.type';
import { seedCode } from '../code/seed-code';

const seedCardFacts = (setup: SeedSetup): SeedCardFacts | null => {
  const { seed, options, app, romSha1 } = setup;
  const code = seedCode(setup);
  if (seed === null || code === null) return null;
  return { seed, seedCode: code, options, app, romSha1 };
};

export { seedCardFacts };
