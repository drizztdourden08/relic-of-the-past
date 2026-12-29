/* @layer bridge-wasm @kind logic */
import { seedCardFacts } from '@rotp/run-record';
import type { SeedCardFacts } from '@rotp/run-record';
import { loadProfile } from '@app/profiles/storage';
import { platformFiles } from '../../storage/platform-files';
import { appVersion } from './app-version';
import { romSha1Of } from './rom-sha1-of';
import { runSeedOf } from './run-seed-of';

const seedFactsFor = async (profileId: string): Promise<SeedCardFacts | null> => {
  const profile = await loadProfile(platformFiles(), profileId);
  const randomizer = profile?.randomizer;
  if (randomizer === undefined || randomizer.seed === '' || profile?.race !== undefined) return null;
  return seedCardFacts({
    app: await appVersion(),
    romSha1: await romSha1Of(profile?.romFile),
    options: { ...randomizer.options.values },
    seed: runSeedOf(randomizer),
  });
};

export { seedFactsFor };
