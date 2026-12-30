/* @layer renderer-components @kind logic */
import type { CreateProfileOptions, ProfileRandomizerConfig } from '@app/profiles/types';
import type { HostedRace, ProfileWizardValues } from '../ProfileCreateWizard.type';
import { hostedConfig } from './hosted-config';
import { raceCreateOptions } from './race-create-options';
import { withRace } from './with-race';

const hostedRaceOptions = async (values: ProfileWizardValues, opts: CreateProfileOptions, own: ProfileRandomizerConfig): Promise<HostedRace> => {
  const { online: { playerName, form } } = values;
  const made = await raceCreateOptions(values, { ...opts, randomizer: hostedConfig(own, playerName) });
  const { randomizer = own } = made;
  const race = { ...made.race, hiddenSeed: randomizer.seed };
  return { made: { ...withRace(made, race), race }, hosted: { form, randomizer } };
};

export { hostedRaceOptions };
