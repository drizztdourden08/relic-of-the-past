/* @layer renderer-lib @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const ROOM_ENTRY = 'room-';

const FLOOR_ENTRY = 'floor-';

const FLOOR_NAMES: Readonly<Partial<Record<string, MessageKey>>> = {
  Hall: 'hud:map.floor.hall', Dark: 'hud:map.floor.dark', Water: 'hud:map.floor.water', Hidden: 'hud:map.floor.hidden',
};

const DOOR_REACH = 5;

const BRACKETS: readonly (readonly [string, string])[] = [['(', ')'], ['（', '）']];

export { BRACKETS, DOOR_REACH, FLOOR_ENTRY, FLOOR_NAMES, ROOM_ENTRY };
