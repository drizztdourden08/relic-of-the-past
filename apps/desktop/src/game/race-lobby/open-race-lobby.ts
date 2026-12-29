/* @layer renderer-lib @kind logic */
import { sharedRaceOf } from '@rotp/race-lobby';
import type { RaceOpenResult } from '@rotp/race-lobby';
import type { OpenLobbyInput, OpenSetup } from './race-lobby.type';
import { changedOptions } from './changed-options';
import { hostedSetupOf } from './hosted-setup-of';
import { SETUP_REFUSED } from './race-lobby.constants';
import { raceLobbyPort } from './race-lobby-port';

const openWith = ({ race, server, password, choices, hosted }: OpenLobbyInput, setup: OpenSetup): Promise<RaceOpenResult> => raceLobbyPort.open({
  server,
  name: race.name,
  play: 'race',
  room: hosted === null ? 'self' : 'archipelago',
  builds: choices.builds,
  setup: { ...sharedRaceOf(race).setup, ...setup },
  ...(password === '' ? {} : { password }),
});

const openRaceLobby = async (input: OpenLobbyInput): Promise<RaceOpenResult> => {
  if (input.hosted !== null) return openWith(input, await hostedSetupOf(input.hosted));
  const options = changedOptions(input.race.options);
  const opened = await openWith(input, { options });
  const isOtherWorld = !opened.ok && opened.failure.code === SETUP_REFUSED && options.length > 0;
  return isOtherWorld ? openWith(input, { options: [] }) : opened;
};

export { openRaceLobby };
