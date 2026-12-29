/* @layer shared-game @kind logic */
import type { MapRoom } from '../../data';
import { isRevealed } from './is-revealed';
import type { MapItems, MapSave } from './map-save.type';
import type { ChestView } from './map-view.type';

const FIRST_CHEST_BIT = 0x10;

const chestViews = (id: number, room: MapRoom, items: MapItems, save: MapSave): readonly ChestView[] => {
  if (!items.compass) return [];
  const word = save.roomWord(id);
  return (room.chests ?? []).map((chest) => ({
    chest,
    opened: (word & (FIRST_CHEST_BIT << chest.index)) !== 0,
    standsOut: chest.size === 'big' && items.bigKey,
  })).filter(({ chest, opened }) => opened || isRevealed(chest.shows, save));
};

export { chestViews };
