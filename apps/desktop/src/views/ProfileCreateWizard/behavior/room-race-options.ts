/* @layer renderer-components @kind logic */
import type { CreateProfileOptions } from '@app/profiles/types';
import { namesOf } from '@app/race-online';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';
import { onlineRaceConfig } from './online-race-config';
import { raceCreateOptions } from './race-create-options';
import { withRace } from './with-race';

const roomRaceOptions = async (values: ProfileWizardValues, opts: CreateProfileOptions): Promise<CreateProfileOptions> => {
  const { online, race: { namePacks, spritePacks } } = values;
  if (opts.randomizer === undefined) return raceCreateOptions(values, opts);
  const randomizer = onlineRaceConfig(opts.randomizer, { slotName: online.playerName.trim(), serverUrl: online.server.trim(), password: online.password });
  const { role, form, players, search } = online;
  if (role === 'guest' && search.kind === 'found') {
    const { race, seed = online.playerName } = search;
    return withRace({ ...opts, randomizer: { ...randomizer, seed }, namePacks: [...namePacks], spritePacks: [...spritePacks] }, race);
  }
  const made = await raceCreateOptions(values, { ...opts, randomizer });
  return { ...made, raceRoom: { form, players: form === 'shared' ? namesOf(players) : [] } };
};

export { roomRaceOptions };
