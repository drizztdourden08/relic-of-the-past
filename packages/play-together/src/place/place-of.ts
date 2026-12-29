/* @layer shared-together @kind logic */
import { POSE_FLAG } from '../pose/pose.constants';
import type { Pose } from '../pose/pose.type';
import type { Place } from './place.type';

const placeOf = ({ flags, room, area, entrance, palace }: Pose): Place =>
  ({ indoors: (flags & POSE_FLAG.indoors) !== 0, room, area, entrance, palace });

export { placeOf };
