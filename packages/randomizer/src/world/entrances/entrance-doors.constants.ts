/* @layer shared-game @kind constants */
import { CAVE_DOORS } from './cave-doors.constants';
import { DUNGEON_DOORS } from './dungeon-doors.constants';
import { SHOP_DOORS } from './shop-doors.constants';
import type { EntranceDoor } from './entrances.type';

const ENTRANCE_DOORS: readonly EntranceDoor[] = [...DUNGEON_DOORS, ...CAVE_DOORS, ...SHOP_DOORS];

export { ENTRANCE_DOORS };
