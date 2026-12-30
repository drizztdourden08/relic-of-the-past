/* @layer shared-game @kind constants */
import { CAVE_DOORS } from './cave-doors.constants';
import { DUNGEON_DOORS } from './dungeon-doors.constants';
import { PASSAGE_DOORS } from './passage-doors.constants';
import { SHOP_DOORS } from './shop-doors.constants';
import type { EntranceDoor } from './entrances.type';

const ENTRANCE_DOORS: readonly EntranceDoor[] = [...DUNGEON_DOORS, ...CAVE_DOORS, ...SHOP_DOORS, ...PASSAGE_DOORS];

export { ENTRANCE_DOORS };
