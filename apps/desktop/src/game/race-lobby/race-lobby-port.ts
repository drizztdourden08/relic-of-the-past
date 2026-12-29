/* @layer renderer-lib @kind logic */
import { joinPlayLobby, openPlayLobby } from '@drizztdourden08/brock-randomizer/archipelago';
import type { RaceLobbyPort } from '@rotp/race-lobby';
import { RACE_RECONNECTS } from './race-lobby.constants';
import { lobbySocket } from './lobby-socket';

const raceLobbyPort: RaceLobbyPort = {
  open: (config) => openPlayLobby(config, { createSocket: lobbySocket }),
  join: (config, deps) => joinPlayLobby(config, { maxReconnects: RACE_RECONNECTS, ...deps, createSocket: lobbySocket }),
};

export { raceLobbyPort };
