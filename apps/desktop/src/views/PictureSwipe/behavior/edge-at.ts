/* @layer renderer-components @kind logic */
import { LEAN, RIBBON_REACH_PX } from '../PictureSwipe.constants';

const edgeAt = (share: number, { width, height }: { width: number; height: number }): number => {
  const eased = share * share * (3 - 2 * share), beyond = RIBBON_REACH_PX + (LEAN * height) / 2;
  return eased * (width + 2 * beyond) - beyond;
};

export { edgeAt };
