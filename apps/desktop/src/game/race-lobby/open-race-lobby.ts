/* @layer renderer-lib @kind logic */
import { olderFactsOf, sharedRaceOf } from '@rotp/race-lobby';
import type { RaceOpenResult } from '@rotp/race-lobby';
import type { OpenLobbyInput, OpenParts } from './race-lobby.type';
import { changedOptions } from './changed-options';
import { hostedSetupOf } from './hosted-setup-of';
import { SETUP_REFUSED } from './race-lobby.constants';
import { raceLobbyPort } from './race-lobby-port';

const openWith = ({ race, server, password, choices, hosted }: OpenLobbyInput, parts: OpenParts): Promise<RaceOpenResult> => raceLobbyPort.open({
  server,
  name: race.name,
  play: 'race',
  room: hosted === null ? 'self' : 'archipelago',
  builds: choices.builds,
  setup: { ...sharedRaceOf(race).setup, ...parts },
  ...(password === '' ? {} : { password }),
});

const openFirst = async (input: OpenLobbyInput, [parts, ...others]: readonly [OpenParts, ...OpenParts[]]): Promise<RaceOpenResult> => {
  const opened = await openWith(input, parts);
  const [next, ...rest] = others;
  const isOtherWorld = !opened.ok && opened.failure.code === SETUP_REFUSED;
  return isOtherWorld && next !== undefined ? openFirst(input, [next, ...rest]) : opened;
};

const openRaceLobby = async (input: OpenLobbyInput): Promise<RaceOpenResult> => {
  const { facts } = sharedRaceOf(input.race).setup;
  if (input.hosted !== null) return openWith(input, { facts, ...await hostedSetupOf(input.hosted) });
  return openFirst(input, [
    { facts, options: changedOptions(input.race.options) },
    { facts, options: [] },
    { facts: olderFactsOf(facts), options: [] },
  ]);
};

export { openRaceLobby };
