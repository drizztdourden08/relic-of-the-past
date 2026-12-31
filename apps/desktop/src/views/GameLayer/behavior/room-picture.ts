/* @layer renderer-components @kind logic */
import type { PlainNow } from './useHdGround.type';
import type { RoomWater } from './useHdWater.type';

const roomPicture = (water: RoomWater | null, plainNow: PlainNow): RoomWater => (plain) => {
  const ground = plain && 'data' in plain ? plainNow(plain) : null;
  return water?.(ground ?? plain) ?? ground;
};

export { roomPicture };
