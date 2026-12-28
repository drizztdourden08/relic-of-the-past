/* @layer bridge-wasm @kind logic */
import { requireHostApi } from '@drizztdourden08/brock-react';
import type { GameSettings } from '@rotp/features';
import { CURRENT_STATE_FORMAT, UNKNOWN_APP_VERSION } from '@rotp/game-core';
import type { RunSetup } from '@rotp/run-record';
import { loadProfile } from '@app/profiles/storage';
import { platformFiles } from '../../storage/platform-files';
import { activeSplits } from './active-splits';
import { romSha1Of } from './rom-sha1-of';
import { runRulesOf } from './run-rules-of';
import { runSeedOf } from './run-seed-of';

const appVersion = (): Promise<string> =>
  Promise.resolve()
    .then(() => requireHostApi().getAppVersion())
    .catch(() => UNKNOWN_APP_VERSION);

const buildRunSetup = async (profileId: string, settings: GameSettings): Promise<RunSetup> => {
  const profile = await loadProfile(platformFiles(), profileId);
  const randomizer = profile?.randomizer;
  return {
    app: await appVersion(),
    core: CURRENT_STATE_FORMAT.id,
    romSha1: await romSha1Of(profile?.romFile),
    vanillaSafe: settings.vanillaSafe,
    options: randomizer === undefined ? {} : { ...randomizer.options.values },
    seed: randomizer === undefined ? null : runSeedOf(randomizer),
    splits: await activeSplits(),
    rules: runRulesOf(settings),
  };
};

export { buildRunSetup };
