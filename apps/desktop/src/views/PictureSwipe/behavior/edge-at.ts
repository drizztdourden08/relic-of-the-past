/* @layer renderer-components @kind logic */
import { RIBBON_REACH_PX } from '../PictureSwipe.constants';

const edgeAt = (share: number, width: number): number => {
  const eased = share * share * (3 - 2 * share);
  return Math.round(eased * (width + 2 * RIBBON_REACH_PX)) - RIBBON_REACH_PX;
};

export { edgeAt };
