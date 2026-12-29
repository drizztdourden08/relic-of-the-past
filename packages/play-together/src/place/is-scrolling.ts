/* @layer shared-together @kind logic */
import type { Pose } from '../pose/pose.type';
import { DUNGEON, LAST_AREA_SCROLL, OVERWORLD, ROOM_SCROLLS } from './place.constants';

/** The picture slides from one room or area to the next, and both are on screen. */
const isScrolling = ({ module, submodule }: Pose): boolean => {
  if (module === DUNGEON) return ROOM_SCROLLS.includes(submodule);
  return module === OVERWORLD && submodule > 0 && submodule <= LAST_AREA_SCROLL;
};

export { isScrolling };
