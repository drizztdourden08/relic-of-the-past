/* @layer renderer-app @kind logic */
import type { TrackerArea } from '@rotp/stream-views';
import { roomScale } from '../../../behavior/room-scale';
import type { LeastRoom, LeastRoomOf } from '../../../stream.type';
import { AREA_ROOM, CHECKS_ROOM } from '../ChecksRoute.constants';
import { areaNeeds } from './area-needs';

const leastRoom = (rows: number, areas: readonly TrackerArea[]): LeastRoomOf => {
  const fixed = CHECKS_ROOM.count + rows * CHECKS_ROOM.row;
  if (areas.length === 0) return () => ({ width: CHECKS_ROOM.width, height: fixed });
  const { width, row } = areaNeeds(areas);
  const widthOf = (columns: number): number => columns * (width + AREA_ROOM.gap) + AREA_ROOM.edge;
  const few: LeastRoom = { width: widthOf(2), height: fixed + AREA_ROOM.edge + 2 * row };
  const whole: LeastRoom[] = Array.from({ length: AREA_ROOM.most }, (_, index) => ({
    width: Math.max(CHECKS_ROOM.narrow, widthOf(index + 1)),
    height: fixed + AREA_ROOM.edge + Math.ceil(areas.length / (index + 1)) * row,
  }));
  return (room) => {
    const best = whole.reduce((a, b) => (roomScale(room, b) > roomScale(room, a) ? b : a));
    return roomScale(room, best) >= Math.min(1, roomScale(room, few)) ? best : few;
  };
};

export { leastRoom };
