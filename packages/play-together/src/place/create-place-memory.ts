/* @layer shared-together @kind logic */
import { POSE_FLAG } from '../pose/pose.constants';
import type { Pose } from '../pose/pose.type';
import { isScrolling } from './is-scrolling';
import { placeOf } from './place-of';
import type { Place } from './place.type';

/** The places a player is on screen in, pose after pose: their own, and while they scroll the one they leave. */
const createPlaceMemory = (): ((pose: Pose) => readonly Place[]) => {
  let firm: Place | null = null;

  return (pose) => {
    const place = placeOf(pose);
    if ((pose.flags & POSE_FLAG.firm) !== 0) firm = place;
    return isScrolling(pose) && firm !== null ? [place, firm] : [place];
  };
};

export { createPlaceMemory };
