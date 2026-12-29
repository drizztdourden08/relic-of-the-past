/* @layer renderer-components @kind logic */
import { lockedSettingsOf } from '@rotp/features';
import { raceSeed } from '@rotp/run-record';
import type { CreateProfileOptions } from '@app/profiles/types';
import { setupOfDraft } from '@app/race-draft';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';

const raceCreateOptions = async (values: ProfileWizardValues, opts: CreateProfileOptions): Promise<CreateProfileOptions> => {
  const { race, name, rom, language, msuPack, palace } = values;
  const randomizer = opts.randomizer === undefined ? undefined : { ...opts.randomizer, seed: raceSeed.of(opts.randomizer.seed) };
  const draft = { ...race, name: race.name.trim() || name };
  const setup = await setupOfDraft(draft, { romFile: rom, randomizer, language, msuPack, palace });
  return {
    ...opts,
    randomizer,
    namePacks: [...race.namePacks],
    spritePacks: [...race.spritePacks],
    race: setup,
    initialConfig: { ...opts.initialConfig, ...setup.settings, ...lockedSettingsOf(setup) },
  };
};

export { raceCreateOptions };
