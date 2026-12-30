/* @layer renderer-components @kind logic */
import type { ShownPicture } from '@app/stores/picture-swipe-store';
import type { SwipeRun } from '../PictureSwipe.type';
import { FRAMES_TO_WAKE, SWIPE_SECONDS } from '../PictureSwipe.constants';

const stepRun = ({ to, share, frames }: SwipeRun, target: ShownPicture, seconds: number): SwipeRun => {
  const isAwake = to === 'original' || frames >= FRAMES_TO_WAKE;
  const step = isAwake ? seconds / SWIPE_SECONDS : 0;
  return { to, share: Math.min(1, Math.max(0, share + (target === to ? step : -step))), frames: frames + 1 };
};

export { stepRun };
