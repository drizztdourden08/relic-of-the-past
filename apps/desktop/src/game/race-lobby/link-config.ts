/* @layer renderer-lib @kind logic */
import { sharedRaceOf } from '@rotp/race-lobby';
import type { RaceJoinConfig } from '@rotp/race-lobby';
import type { RaceSetup } from '@rotp/run-record';
import type { RacePlaceTokens } from '@app/ipc/race-keys-contract.type';
import type { ProfileRaceLobby } from '@app/profiles/types';
import { raceJoinConfig } from './race-join-config';

const heldPlace = ({ joinToken, hostToken, token }: RacePlaceTokens): Pick<RaceJoinConfig, 'lobby' | 'hostToken' | 'token'> =>
  ({ lobby: { joinToken }, hostToken, token: token ?? null });

const linkConfig = (race: RaceSetup, { server, code, role, playerName }: ProfileRaceLobby, place: RacePlaceTokens | null): Promise<RaceJoinConfig> =>
  raceJoinConfig({
    server,
    displayName: playerName,
    ...(place === null ? { lobby: { code }, token: null } : heldPlace(place)),
    ...(role === 'host' ? { setupData: sharedRaceOf(race).data } : {}),
  });

export { linkConfig };
