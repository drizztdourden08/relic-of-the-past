/* @layer shared-together @kind types */
import type { Pose } from '../pose/pose.type';

type Place = Pick<Pose, 'room' | 'area' | 'entrance' | 'palace'> & { indoors: boolean };

/** Whether the game uses a room for more than one house or cave, so that its number alone does not name a place. */
type IsSharedRoom = (room: number) => boolean;

export type { IsSharedRoom, Place };
