/* @layer renderer-components @kind logic */
import { placementHash } from '@rotp/run-record';
import type { RaceSetup } from '@rotp/run-record';
import { failureText, openRaceLobby, refusalText } from '@app/game/race-lobby';
import type { CreateProfileOptions, ProfileRaceLobby } from '@app/profiles/types';
import type { RaceOnlineDraft } from '@app/race-online';
import { rollPlacement } from '@app/randomizer/roll/roll-placement';
import type { OnlineOptions, ProfileWizardValues } from '../ProfileCreateWizard.type';
import { raceCreateOptions } from './race-create-options';
import { withRace } from './with-race';

const lobbyOf = ({ role, server, playerName, choices }: RaceOnlineDraft, code: string): ProfileRaceLobby =>
  ({ role, server: server.trim(), playerName: playerName.trim(), choices, code });

const hostOptions = async (values: ProfileWizardValues, opts: CreateProfileOptions): Promise<OnlineOptions> => {
  const { server, password, choices } = values.online;
  const made = await raceCreateOptions(values, opts);
  const opened = await openRaceLobby({ race: made.race, server: server.trim(), password, choices });
  if (!opened.ok) return { ok: false, text: failureText(opened.failure) };
  const { code, joinToken, hostToken } = opened.lobby;
  return { ok: true, opts: { ...made, raceLobby: lobbyOf(values.online, code) }, place: { joinToken, hostToken } };
};

const rollsTheRace = ({ placement }: RaceSetup, randomizer: CreateProfileOptions['randomizer']): boolean =>
  placement === null || (randomizer !== undefined && placementHash(rollPlacement(randomizer)) === placement);

const guestOptions = (values: ProfileWizardValues, opts: CreateProfileOptions, race: RaceSetup): OnlineOptions => {
  const { hiddenSeed } = race;
  const randomizer = opts.randomizer === undefined || hiddenSeed === null ? undefined : { ...opts.randomizer, seed: hiddenSeed };
  if (!rollsTheRace(race, randomizer)) return { ok: false, text: refusalText({ reason: 'seed' }) };
  const { namePacks, spritePacks } = values.race;
  const made = withRace({ ...opts, randomizer, namePacks: [...namePacks], spritePacks: [...spritePacks] }, race);
  return { ok: true, opts: { ...made, raceLobby: lobbyOf(values.online, values.online.code) }, place: null };
};

const onlineRaceOptions = async (values: ProfileWizardValues, opts: CreateProfileOptions): Promise<OnlineOptions> => {
  const { role, search } = values.online;
  return role === 'guest' && search.kind === 'found' ? guestOptions(values, opts, search.race) : hostOptions(values, opts);
};

export { onlineRaceOptions };
