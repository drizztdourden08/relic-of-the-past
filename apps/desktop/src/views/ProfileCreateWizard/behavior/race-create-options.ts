/* @layer renderer-components @kind logic */
import { lockedSettingsOf } from '@rotp/features';
import { raceSeed } from '@rotp/run-record';
import type { RaceSetup } from '@rotp/run-record';
import type { CreateProfileOptions } from '@app/profiles/types';
import { setupOfDraft } from '@app/race-draft';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';

const withRace = (opts: CreateProfileOptions, race: RaceSetup): CreateProfileOptions => ({
  ...opts,
  race,
  initialConfig: { ...opts.initialConfig, ...race.settings, ...lockedSettingsOf(race) },
});

const raceCreateOptions = async (values: ProfileWizardValues, opts: CreateProfileOptions): Promise<CreateProfileOptions & { race: RaceSetup }> => {
  const { race, name, rom, language, msuPack, palace } = values;
  const randomizer = opts.randomizer === undefined ? undefined : { ...opts.randomizer, seed: raceSeed.of(opts.randomizer.seed) };
  const draft = { ...race, name: race.name.trim() || name };
  const setup = await setupOfDraft(draft, { romFile: rom, randomizer, language, msuPack, palace });
  return {
    ...withRace({ ...opts, randomizer, namePacks: [...race.namePacks], spritePacks: [...race.spritePacks] }, setup),
    race: setup,
  };
};

export { raceCreateOptions, withRace };
