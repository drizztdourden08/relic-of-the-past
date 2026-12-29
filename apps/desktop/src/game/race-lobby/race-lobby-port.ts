/* @layer renderer-lib @kind logic */
import { joinPlayLobby, openPlayLobby } from '@drizztdourden08/brock-randomizer/archipelago';
import type { RaceLobbyPort } from '@rotp/race-lobby';

const raceLobbyPort: RaceLobbyPort = { open: openPlayLobby, join: joinPlayLobby };

export { raceLobbyPort };
