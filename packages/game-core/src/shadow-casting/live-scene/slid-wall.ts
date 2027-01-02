/* @layer bridge-wasm @kind logic */
import type { CoreRoom } from '../core-frame';
import type { SlidWall } from '../renderer/slid-wall.type';
import { AREA_PX, ROOM_GRID } from './live-scene.constants';
import type { LiveView, RoomState } from './live-scene.type';

const slidWall = ({ left, top }: Pick<LiveView, 'left' | 'top'>, room: CoreRoom, { slid }: Pick<RoomState, 'slid'>): SlidWall | null => {
  const slide = room.slide();
  if (!slide || slide.shift === slid) return null;
  const across = (room.index % ROOM_GRID) * AREA_PX - left, down = Math.floor(room.index / ROOM_GRID) * AREA_PX - top;
  return { box: [slide.left + across, slide.top + down, slide.right + across, slide.bottom + down], by: slide.shift - slid };
};

export { slidWall };
