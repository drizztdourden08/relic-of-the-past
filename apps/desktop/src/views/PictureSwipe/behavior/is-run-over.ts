/* @layer renderer-components @kind logic */
import type { ShownPicture } from '@app/stores/picture-swipe-store';
import type { SwipeRun } from '../PictureSwipe.type';

const isRunOver = ({ to, share }: SwipeRun, target: ShownPicture): boolean => (target === to ? share >= 1 : share <= 0);

export { isRunOver };
