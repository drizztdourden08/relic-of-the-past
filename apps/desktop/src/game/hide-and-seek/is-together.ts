/* @layer bridge-wasm @kind logic */
import { samePlace } from '@rotp/play-modes';
import type { Pose } from '@rotp/play-together';
import { ownPose } from './own-pose';
import { readSpot } from './read-spot';

const isTogether = (other: Pose | undefined): boolean => {
  const own = other === undefined ? null : ownPose();
  return own !== null && other !== undefined && samePlace(readSpot(own).place, readSpot(other).place);
};

export { isTogether };
