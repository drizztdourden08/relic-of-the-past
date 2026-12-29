/* @layer renderer-components @kind logic */
import { PLAY_STEPS } from '../FlyingTilePicture.constants';

const playStep = (index: number, count: number): number => Math.floor((index / Math.max(1, count)) * PLAY_STEPS);

export { playStep };
