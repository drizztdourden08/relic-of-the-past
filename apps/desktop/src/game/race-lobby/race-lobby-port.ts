/* @layer renderer-lib @kind logic */
import { joinPlayLobby, openPlayLobby } from '@drizztdourden08/brock-randomizer/archipelago';
import { createMainSocket } from '@drizztdourden08/brock-randomizer/renderer';
import type { RaceLobbyPort } from '@rotp/race-lobby';
import { RACE_RECONNECTS } from './race-lobby.constants';

const raceLobbyPort: RaceLobbyPort = {
  open: (config) => openPlayLobby(config, { createSocket: createMainSocket }),
  join: (config, deps) => joinPlayLobby(config, { maxReconnects: RACE_RECONNECTS, ...deps, createSocket: createMainSocket }),
};

export { raceLobbyPort };
