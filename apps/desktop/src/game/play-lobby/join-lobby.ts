/* @layer renderer-lib @kind logic */
import { joinPlayLobby } from '@drizztdourden08/brock-randomizer/archipelago';
import type { PlaySession } from '@drizztdourden08/brock-randomizer/archipelago';
import { createMainSocket } from '@drizztdourden08/brock-randomizer/renderer';
import { raceJoinConfig } from '../race-lobby/race-join-config';
import { CAPABILITIES, RECONNECTS } from './play-lobby.constants';
import type { LobbyPlace, OpenLobby } from './play-lobby.type';

const joinLobby = async (play: OpenLobby['play'], { server, code, name, joinToken, hostToken, token }: LobbyPlace): Promise<PlaySession> => {
  const config = await raceJoinConfig({
    server,
    displayName: name,
    lobby: joinToken === undefined ? { code } : { joinToken },
    token: token ?? null,
    ...(hostToken === undefined ? {} : { hostToken }),
  });
  return joinPlayLobby({ ...config, capabilities: CAPABILITIES[play] }, { createSocket: createMainSocket, maxReconnects: RECONNECTS });
};

export { joinLobby };
