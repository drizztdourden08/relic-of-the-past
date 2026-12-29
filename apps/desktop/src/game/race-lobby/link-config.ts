/* @layer renderer-lib @kind logic */
import { sharedRaceOf } from '@rotp/race-lobby';
import type { RaceJoinConfig } from '@rotp/race-lobby';
import type { RaceSetup } from '@rotp/run-record';
import type { RacePlaceTokens } from '@app/ipc/race-keys-contract.type';
import type { ProfileRaceLobby } from '@app/profiles/types';
import { raceJoinConfig } from './race-join-config';

const heldPlace = (code: string, place: RacePlaceTokens | null): Pick<RaceJoinConfig, 'lobby' | 'hostToken' | 'token'> =>
  ({ lobby: place?.joinToken === undefined ? { code } : { joinToken: place.joinToken }, hostToken: place?.hostToken, token: place?.token ?? null });

const linkConfig = (race: RaceSetup, { server, code, role, playerName }: ProfileRaceLobby, place: RacePlaceTokens | null): Promise<RaceJoinConfig> =>
  raceJoinConfig({
    server,
    displayName: playerName,
    ...heldPlace(code, place),
    ...(role === 'host' ? { setupData: sharedRaceOf(race).data } : {}),
  });

export { linkConfig };
