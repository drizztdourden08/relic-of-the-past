/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { START_REGION } from './start-spots.constants';
import { startSpotsOf } from './start-spots-of';
import type { SlotKey } from '../location-key.type';
import type { StartGear } from './start-of-game.type';

const startSpotsOfRegion = (startGear: StartGear | undefined, region: RegionId): SlotKey[] =>
  (region === START_REGION && startGear !== undefined ? startSpotsOf(startGear) : []);

export { startSpotsOfRegion };
