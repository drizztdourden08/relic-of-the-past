/* @layer shared-together @kind logic */
import { NO_PALACE } from './place.constants';
import type { IsSharedRoom, Place } from './place.type';

const samePlace = (a: Place, b: Place, isSharedRoom: IsSharedRoom): boolean => {
  if (a.indoors !== b.indoors) return false;
  if (!a.indoors) return a.area === b.area;
  if (a.room !== b.room || a.palace !== b.palace) return false;
  if (a.palace !== NO_PALACE || !isSharedRoom(a.room)) return true;
  return a.entrance === b.entrance && a.area === b.area;
};

export { samePlace };
