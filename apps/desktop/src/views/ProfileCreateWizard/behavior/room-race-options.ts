/* @layer renderer-components @kind logic */
import type { CreateProfileOptions, ProfileRandomizerConfig } from '@app/profiles/types';
import { namesOf } from '@app/race-online';
import type { RaceOnlineDraft } from '@app/race-online';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';
import { raceCreateOptions } from './race-create-options';
import { withRace } from './with-race';

const connected = (randomizer: ProfileRandomizerConfig, { server, playerName, password }: RaceOnlineDraft): ProfileRandomizerConfig => ({
  ...randomizer,
  mode: 'online',
  slotName: playerName.trim(),
  deathLink: false,
  trackOtherPlayers: true,
  ...(server.trim() === '' ? {} : { serverUrl: server.trim() }),
  ...(password === '' ? {} : { password }),
});

const roomRaceOptions = async (values: ProfileWizardValues, opts: CreateProfileOptions): Promise<CreateProfileOptions> => {
  const { online, race: { namePacks, spritePacks } } = values;
  if (opts.randomizer === undefined) return raceCreateOptions(values, opts);
  const randomizer = connected(opts.randomizer, online);
  const { role, form, players, search } = online;
  if (role === 'guest' && search.kind === 'found') {
    const { race, seed = online.playerName } = search;
    return withRace({ ...opts, randomizer: { ...randomizer, seed }, namePacks: [...namePacks], spritePacks: [...spritePacks] }, race);
  }
  const made = await raceCreateOptions(values, { ...opts, randomizer });
  return { ...made, raceRoom: { form, players: form === 'shared' ? namesOf(players) : [] } };
};

export { roomRaceOptions };
