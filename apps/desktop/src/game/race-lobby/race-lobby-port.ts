/* @layer renderer-lib @kind logic */
import { joinPlayLobby, openPlayLobby } from '@drizztdourden08/brock-randomizer/archipelago';
import type { RaceLobbyPort } from '@rotp/race-lobby';
import { lobbySocketFor } from '@app/home-link';
import { RACE_RECONNECTS } from './race-lobby.constants';

const raceLobbyPort: RaceLobbyPort = {
  open: (config) => openPlayLobby(config, { createSocket: lobbySocketFor(null) }),
  join: (config, { code, ...deps }) => joinPlayLobby(config, { maxReconnects: RACE_RECONNECTS, ...deps, createSocket: lobbySocketFor(code) }),
};

export { raceLobbyPort };
