/* @layer renderer-lib @kind logic */
import { sharedRaceOf } from '@rotp/race-lobby';
import type { RaceOpenResult } from '@rotp/race-lobby';
import type { OpenLobbyInput, OpenOptions } from './race-lobby.type';
import { changedOptions } from './changed-options';
import { SETUP_REFUSED } from './race-lobby.constants';
import { raceLobbyPort } from './race-lobby-port';

const openWith = ({ race, server, password, choices }: OpenLobbyInput, options: OpenOptions): Promise<RaceOpenResult> => raceLobbyPort.open({
  server,
  name: race.name,
  play: 'race',
  room: 'self',
  builds: choices.builds,
  setup: { ...sharedRaceOf(race).setup, options },
  ...(password === '' ? {} : { password }),
});

const openRaceLobby = async (input: OpenLobbyInput): Promise<RaceOpenResult> => {
  const options = changedOptions(input.race.options);
  const opened = await openWith(input, options);
  const isOtherWorld = !opened.ok && opened.failure.code === SETUP_REFUSED && options.length > 0;
  return isOtherWorld ? openWith(input, []) : opened;
};

export { openRaceLobby };
