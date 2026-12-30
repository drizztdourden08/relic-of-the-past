/* @layer renderer-lib @kind logic */
import { createLobbyClientInfo, lobbyPlatformOf } from '@drizztdourden08/brock-randomizer/archipelago';
import { buildInfoOf } from '@rotp/build-code';
import { GAME_ID } from '@rotp/race-lobby';
import type { RaceJoinConfig } from '@rotp/race-lobby';
import { DEFAULT_AP_VERSION } from '@rotp/randomizer';
import { buildStateOf, programBuild } from '@app/build-code';
import { appVersion } from '@app/game/run/app-version';
import { ROTP_LOBBY_CLIENT } from '@app/randomizer/rotp-randomizer/rotp-archipelia.constants';
import { hostSystem } from './host-system';
import { DEVELOPMENT_BUILD, OFFICIAL } from './race-lobby.constants';

const raceJoinConfig = async (
  place: Pick<RaceJoinConfig, 'server' | 'lobby' | 'hostToken' | 'token' | 'displayName' | 'setupData'>,
): Promise<RaceJoinConfig> => {
  const [version, build] = await Promise.all([appVersion(), programBuild()]);
  const info = build === null ? null : buildInfoOf(build, await buildStateOf(build));
  return {
    ...place,
    client: createLobbyClientInfo(ROTP_LOBBY_CLIENT, { version, signed: info?.state === OFFICIAL, platform: lobbyPlatformOf(...hostSystem()) }),
    game: { id: GAME_ID, version },
    buildCode: info?.code ?? DEVELOPMENT_BUILD,
    archipelago: { version: DEFAULT_AP_VERSION },
  };
};

export { raceJoinConfig };
