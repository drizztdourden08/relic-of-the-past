/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { CURRENT_STATE_FORMAT } from '@rotp/game-core';
import type { RunSetup } from '@rotp/run-record';
import { loadProfile } from '@app/profiles/storage';
import { platformFiles } from '../../storage/platform-files';
import { activeSplits } from './active-splits';
import { appVersion } from './app-version';
import { romSha1Of } from './rom-sha1-of';
import { runRaceOf } from './run-race-of';
import { runRulesOf } from './run-rules-of';
import { runSeedOf } from './run-seed-of';

const buildRunSetup = async (profileId: string, settings: GameSettings): Promise<RunSetup> => {
  const profile = await loadProfile(platformFiles(), profileId);
  const randomizer = profile?.randomizer;
  const race = profile?.race;
  return {
    app: await appVersion(),
    core: CURRENT_STATE_FORMAT.id,
    romSha1: await romSha1Of(profile?.romFile),
    vanillaSafe: settings.vanillaSafe,
    options: randomizer === undefined ? {} : { ...randomizer.options.values },
    seed: randomizer === undefined || race !== undefined ? null : runSeedOf(randomizer),
    splits: await activeSplits(),
    rules: runRulesOf(settings),
    ...(race === undefined ? {} : { race: runRaceOf(race) }),
  };
};

export { buildRunSetup };
