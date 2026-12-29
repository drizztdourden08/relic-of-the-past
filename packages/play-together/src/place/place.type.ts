/* @layer shared-together @kind types */
import type { Pose } from '../pose/pose.type';

type Place = Pick<Pose, 'room' | 'area' | 'entrance' | 'palace'> & { indoors: boolean };

type IsSharedRoom = (room: number) => boolean;

export type { IsSharedRoom, Place };
