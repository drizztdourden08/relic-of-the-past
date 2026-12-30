/* @layer shared-game @kind logic */
import { bossSpotsOf } from '../boss-spots/boss-spots-of';
import { STARTING_HEARTS } from '../difficulty/difficulty';
import { heartCapOfValues } from '../difficulty/difficulty-from-snapshot';
import { ROOM_SHARE } from './hearts-asked.constants';
import type { PartialOptionValues } from '../options.type';

const heartRoomOf = (values: PartialOptionValues): number => {
  const free = heartCapOfValues(values) - STARTING_HEARTS - bossSpotsOf(values).containers.length;
  return STARTING_HEARTS + Math.max(0, Math.floor(free * ROOM_SHARE));
};

export { heartRoomOf };
