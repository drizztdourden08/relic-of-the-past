/* @layer shared-game @kind constants */
import { ENTRANCE_DOORS } from './entrance-doors.constants';
import type { EntranceId } from './entrances.type';

const DARK_DOORS: ReadonlySet<EntranceId> = new Set(ENTRANCE_DOORS.filter(({ world }) => world === 'dark').map(({ id }) => id));

const DOOR_EXITS: ReadonlySet<string> = new Set(ENTRANCE_DOORS.flatMap(({ way, back }) => [way, back]));

const DOORS_OF_THE_RESCUE: ReadonlySet<EntranceId> = new Set<EntranceId>(['castle-south', 'castle-west', 'castle-east', 'sanctuary']);

const PLACES_WITHOUT_A_PRIZE: ReadonlySet<EntranceId> = new Set<EntranceId>(['tower', 'castle-tower', 'castle-south', 'castle-west', 'castle-east']);

const TOWER_DOOR = 'Ganons Tower';

export { DARK_DOORS, DOOR_EXITS, DOORS_OF_THE_RESCUE, PLACES_WITHOUT_A_PRIZE, TOWER_DOOR };
