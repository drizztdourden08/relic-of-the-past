/* @layer renderer-lib @kind logic */
import { sharedRaceOf } from '@rotp/race-lobby';
import type { RaceOpenResult } from '@rotp/race-lobby';
import type { OpenLobbyInput } from './race-lobby.type';
import { raceLobbyPort } from './race-lobby-port';

const openRaceLobby = ({ race, server, password, choices }: OpenLobbyInput): Promise<RaceOpenResult> => raceLobbyPort.open({
  server,
  name: race.name,
  play: 'race',
  room: 'self',
  builds: choices.builds,
  setup: sharedRaceOf(race).setup,
  ...(password === '' ? {} : { password }),
});

export { openRaceLobby };
