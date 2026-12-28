/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { itemNameText } from '../display-names/item-name-text';
import { DARK_ROOM_LIGHT_ITEMS } from './dark-room-lights.constants';
import { LIGHTS_BEHIND_WORLD_SHUFFLE } from './dark-room-forced.constants';
import type { DarkRoomLightField } from '@rotp/game-core';

const forcedDarkRoomLightReasons = (
  includeWorldItems: boolean,
): ReadonlyMap<DarkRoomLightField, Message> => new Map(
  includeWorldItems ? [] : LIGHTS_BEHIND_WORLD_SHUFFLE.map((field) => [
    field,
    msg('randomizer-rotp:dark-room.world-shuffle-reason', { get name() { return itemNameText(DARK_ROOM_LIGHT_ITEMS[field]); } }),
  ]),
);

export { forcedDarkRoomLightReasons };
