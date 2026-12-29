/* @layer bridge-wasm @kind constants */
import type { DungeonId } from '@rotp/game-data';
import type { LocationKey } from '../../world/location-key';

const EASTERN_PALACE: DungeonId = 'dungeon-003';
const GANONS_TOWER: DungeonId = 'dungeon-013';

const EASTERN_CHEST: LocationKey = 'check-117';
const EASTERN_PRIZE: LocationKey = 'check-122';
const DESERT_PRIZE: LocationKey = 'check-131';
const HERA_CHEST: LocationKey = 'check-139';
const PALACE_OF_DARKNESS_PRIZE: LocationKey = 'check-156';
const TURTLE_ROCK_PRIZE: LocationKey = 'check-232';
const FLUTE_SPOT: LocationKey = 'check-008';
const KING_ZORA: LocationKey = 'check-019';
const ICE_ROD_CAVE: LocationKey = 'check-053';
const LIBRARY: LocationKey = 'check-055';
const PEDESTAL: LocationKey = 'check-072';

const VANILLA_TOWER_COUNT = 7;

export {
  DESERT_PRIZE, EASTERN_CHEST, EASTERN_PALACE, EASTERN_PRIZE, FLUTE_SPOT, GANONS_TOWER, HERA_CHEST, ICE_ROD_CAVE, KING_ZORA,
  LIBRARY, PALACE_OF_DARKNESS_PRIZE, PEDESTAL, TURTLE_ROCK_PRIZE, VANILLA_TOWER_COUNT,
};
