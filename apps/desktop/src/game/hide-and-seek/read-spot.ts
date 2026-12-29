/* @layer bridge-wasm @kind logic */
import type { Spot } from '@rotp/play-modes';
import { NO_PALACE, POSE_FLAG, placeOf } from '@rotp/play-together';
import type { Pose } from '@rotp/play-together';
import { isSharedRoom } from '../together/is-shared-room';
import { DARK_BIT, SPECIAL_FROM } from './hide-and-seek.constants';

const worldOf = (area: number): 'light' | 'dark' | 'special' => {
  if (area >= SPECIAL_FROM) return 'special';
  return (area & DARK_BIT) === 0 ? 'light' : 'dark';
};

const readSpot = (pose: Pose): Spot => {
  const { indoors, room, area, entrance, palace } = placeOf(pose);
  const isShared = indoors && palace === NO_PALACE && isSharedRoom(room);
  return {
    place: {
      world: indoors ? 'indoors' : worldOf(area),
      screen: indoors ? room : area,
      entrance: isShared ? entrance : null,
      floor: (pose.floor & 1) === 0 ? 0 : 1,
      firm: (pose.flags & POSE_FLAG.firm) !== 0,
    },
    x: pose.x,
    y: pose.y,
  };
};

export { readSpot };
