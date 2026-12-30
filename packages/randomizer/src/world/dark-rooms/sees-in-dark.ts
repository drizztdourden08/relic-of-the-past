/* @layer shared-game @kind logic */
import type { ItemId } from '@rotp/game-data';
import type { DarkRoomSetting } from '@rotp/game-core';
import { DARK_ROOM_LIGHT_FIELDS, DARK_ROOM_LIGHT_ITEMS, REFERENCE_DARK_ROOM_SETTING } from './dark-room-lights.constants';

const seesInDark = (items: ReadonlySet<ItemId>, { requireLight, lights }: DarkRoomSetting = REFERENCE_DARK_ROOM_SETTING): boolean => {
  const allowed = DARK_ROOM_LIGHT_FIELDS.filter((field) => lights[field]);
  return !requireLight || allowed.length === 0 || allowed.some((field) => items.has(DARK_ROOM_LIGHT_ITEMS[field]));
};

export { seesInDark };
