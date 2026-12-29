/* @layer shared-together @kind logic */
import { NO_PALACE } from './place.constants';
import type { IsSharedRoom, Place } from './place.type';

/**
 * Two players stand in one place: the same room or the same outdoor area. Several houses share one room, and
 * there the door and the area it lies in must be the same too.
 */
const samePlace = (a: Place, b: Place, isSharedRoom: IsSharedRoom): boolean => {
  if (a.indoors !== b.indoors) return false;
  if (!a.indoors) return a.area === b.area;
  if (a.room !== b.room || a.palace !== b.palace) return false;
  if (a.palace !== NO_PALACE || !isSharedRoom(a.room)) return true;
  return a.entrance === b.entrance && a.area === b.area;
};

export { samePlace };
