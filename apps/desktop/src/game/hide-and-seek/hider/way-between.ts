/* @layer bridge-wasm @kind logic */
import type { Pose } from '@rotp/play-together';
import { AREAS_IN_ROW, DARK_BIT, OTHER_WORLD_PX, SCREEN_PX, SPECIAL_FROM } from '../hide-and-seek.constants';
import { readSpot } from '../read-spot';

const outdoorPoint = (pose: Pose): { x: number; y: number } => {
  const { place, x, y } = readSpot(pose);
  if (place.world !== 'indoors' && pose.area < SPECIAL_FROM) return { x, y };
  const area = pose.area % DARK_BIT;
  return { x: (area % AREAS_IN_ROW) * SCREEN_PX, y: Math.floor(area / AREAS_IN_ROW) * SCREEN_PX };
};

const wayBetween = (one: Pose, other: Pose): number => {
  const from = outdoorPoint(one);
  const to = outdoorPoint(other);
  const otherWorld = (one.area & DARK_BIT) === (other.area & DARK_BIT) ? 0 : OTHER_WORLD_PX;
  return Math.round(Math.hypot(from.x - to.x, from.y - to.y)) + otherWorld;
};

export { wayBetween };
