/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import type { GroundDrop } from './live-drops.type';
import { touchesDrop } from './touches-drop';

const besideDrop = (drop: GroundDrop, at: Point): boolean => touchesDrop({ ...drop, height: 0 }, at);

export { besideDrop };
