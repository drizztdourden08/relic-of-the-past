/* @layer shared-game @kind logic */
import type { MapRoom } from '../../data';
import type { MapItems } from './map-save.type';
import { EVERY_QUARTER, NOTHING_HELD } from './map-view.constants';

const isPointedAt = ({ checks = [] }: MapRoom, { compass }: MapItems): boolean => compass && checks.some(({ kind }) => kind === 'boss');

const heldInRoom = (room: MapRoom, items: MapItems, word: number): MapItems => {
  if (!room.secret || isPointedAt(room, items)) return items;
  return (word & EVERY_QUARTER) === 0 ? NOTHING_HELD : { ...items, map: false };
};

export { heldInRoom };
