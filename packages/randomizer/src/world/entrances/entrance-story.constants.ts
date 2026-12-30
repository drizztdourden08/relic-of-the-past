/* @layer shared-game @kind constants */
import { DUNGEON_DOORS } from './dungeon-doors.constants';
import type { EntranceId } from './entrances.type';

const DARK_DOORS: ReadonlySet<EntranceId> = new Set(DUNGEON_DOORS.filter(({ world }) => world === 'dark').map(({ id }) => id));

const DOOR_EXITS: ReadonlySet<string> = new Set(DUNGEON_DOORS.flatMap(({ way, back }) => [way, back]));

const DOORS_OF_THE_RESCUE: ReadonlySet<EntranceId> = new Set<EntranceId>(['castle-south', 'castle-west', 'castle-east', 'sanctuary']);

const FIRST_KEY_SHOP: EntranceId = 'kakariko-shop';

const PLACES_WITHOUT_A_PRIZE: ReadonlySet<EntranceId> = new Set<EntranceId>(['tower', 'castle-tower', 'castle-south', 'castle-west', 'castle-east']);

const NOBODY_PASSES: ReadonlySet<string> = new Set([
  'Superbunny Cave Exit (Bottom)', 'Paradox Cave Bomb Jump', 'Paradox Cave Push Block Reverse', 'Old Man Cave Exit (West)',
  'Skull Woods First Section Bomb Jump',
]);

const TOWER_DOOR = 'Ganons Tower';

export { DARK_DOORS, DOOR_EXITS, DOORS_OF_THE_RESCUE, FIRST_KEY_SHOP, NOBODY_PASSES, PLACES_WITHOUT_A_PRIZE, TOWER_DOOR };
