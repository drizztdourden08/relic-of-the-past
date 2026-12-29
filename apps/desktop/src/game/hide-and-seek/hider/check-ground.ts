/* @layer bridge-wasm @kind logic */
import { hidingFault } from '@rotp/play-modes';
import type { HideRules } from '@rotp/play-modes';
import type { Pose } from '@rotp/play-together';
import { readHidingPlace } from '../read-hiding-place';
import { readSpot } from '../read-spot';
import { NO_AIR } from './check-ground.constants';
import type { GroundCheck } from './hider.type';

const isOnGround = ({ z }: Pose): boolean => z === 0 || z >= NO_AIR;

const checkGround = (rules: HideRules, pose: Pose): GroundCheck | null => {
  const spot = readSpot(pose);
  const read = readHidingPlace(pose, spot);
  if (read === null) return null;
  const isStanding = spot.place.firm && isOnGround(pose);
  return { screenId: read.screenId, fault: hidingFault({ rules, spot: read.spot, isStanding, hasWay: read.hasWay }) };
};

export { checkGround };
