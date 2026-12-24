/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import { LIFT_PX } from './drop-contact.constants';
import type { GroundDrop } from './live-drops.type';

const dropAim = ({ standAt, height }: GroundDrop): Point =>
  ({ x: standAt.x, y: standAt.y - Math.max(0, Math.min(height, LIFT_PX)) });

export { dropAim };
