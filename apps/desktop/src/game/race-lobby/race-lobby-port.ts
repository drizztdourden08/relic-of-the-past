/* @layer renderer-lib @kind logic */
import { createStandIn } from '@rotp/race-lobby';
import type { RaceLobbyPort } from '@rotp/race-lobby';
import { openWire } from './open-wire';

const raceLobbyPort: RaceLobbyPort = createStandIn(openWire);

export { raceLobbyPort };
