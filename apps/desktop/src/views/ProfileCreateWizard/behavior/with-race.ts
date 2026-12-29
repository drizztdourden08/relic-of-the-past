/* @layer renderer-components @kind logic */
import { lockedSettingsOf } from '@rotp/features';
import type { RaceSetup } from '@rotp/run-record';
import type { CreateProfileOptions } from '@app/profiles/types';

const withRace = (opts: CreateProfileOptions, race: RaceSetup): CreateProfileOptions => ({
  ...opts,
  race,
  initialConfig: { ...opts.initialConfig, ...race.settings, ...lockedSettingsOf(race) },
});

export { withRace };
