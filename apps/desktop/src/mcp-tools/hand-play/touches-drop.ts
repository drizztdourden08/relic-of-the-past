/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import { CONTACT_PX } from './drop-contact.constants';
import type { GroundDrop } from './live-drops.type';

const touchesDrop = ({ standAt, height }: GroundDrop, at: Point, slack = 0): boolean => {
  const gapX = at.x - standAt.x;
  const gapY = at.y - standAt.y + height;
  return gapX >= CONTACT_PX.left - slack && gapX <= CONTACT_PX.right + slack
    && gapY >= CONTACT_PX.up - slack && gapY <= CONTACT_PX.down + slack;
};

export { touchesDrop };
