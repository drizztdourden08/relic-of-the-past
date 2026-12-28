/* @layer renderer-app @kind logic */
import type { TrackerArea } from '@rotp/stream-views';
import { roomScale } from '../../../behavior/room-scale';
import type { LeastRoom, LeastRoomOf } from '../../../stream.type';
import { AREA_ROOM, CHECKS_ROOM } from '../ChecksRoute.constants';
import { areaWidth } from './area-width';

const leastRoom = (rows: number, areas: readonly TrackerArea[]): LeastRoomOf => {
  const fixed = CHECKS_ROOM.count + rows * CHECKS_ROOM.row;
  if (areas.length === 0) return () => ({ width: CHECKS_ROOM.width, height: fixed });
  const few: LeastRoom = { width: CHECKS_ROOM.width, height: fixed + CHECKS_ROOM.areas };
  const needs = areaWidth(areas) + AREA_ROOM.gap;
  const whole: LeastRoom[] = Array.from({ length: AREA_ROOM.most }, (_, index) => ({
    width: Math.max(CHECKS_ROOM.narrow, (index + 1) * needs + AREA_ROOM.edge),
    height: fixed + AREA_ROOM.edge + Math.ceil(areas.length / (index + 1)) * AREA_ROOM.row,
  }));
  return (room) => {
    const best = whole.reduce((a, b) => (roomScale(room, b) > roomScale(room, a) ? b : a));
    return roomScale(room, best) >= Math.min(1, roomScale(room, few)) ? best : few;
  };
};

export { leastRoom };
