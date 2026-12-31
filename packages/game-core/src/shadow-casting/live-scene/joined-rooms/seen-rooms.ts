/* @layer bridge-wasm @kind logic */
import { quartersShown } from '../../../fluid/quarters-shown';
import { roomsBeside } from '../../../fluid/rooms-beside';
import type { CoreRoom } from '../../core-frame';
import { roomOfCore } from '../../core-frame';
import type { Rect } from '../../joined-land';
import { ROOM_GRID } from '../live-scene.constants';
import { HALF_PX, ROOM_PX } from './joined-rooms.constants';
import type { SeenRoom } from './joined-rooms.type';

const homeOf = (index: number): readonly [x: number, y: number] => [(index % ROOM_GRID) * ROOM_PX, Math.floor(index / ROOM_GRID) * ROOM_PX];

const isWithin = ({ left, top, right, bottom }: Rect, x: number, y: number): boolean => x >= left && y >= top && x < right && y < bottom;

const playedRoom = (room: CoreRoom): SeenRoom => {
  const home = homeOf(room.index), [left, top] = home, quarters = quartersShown();
  return { room, home, part: { left, top, right: left + ROOM_PX, bottom: top + ROOM_PX }, isPlayed: true, isInWay: false, shareAt: (x, y) => quarters[(y >= HALF_PX ? 2 : 0) + (x >= HALF_PX ? 1 : 0)] ?? 1 };
};

const allRooms = (played: CoreRoom): readonly SeenRoom[] => [playedRoom(played), ...roomsBeside().flatMap(({ room: index, core, shift, part: { x, y, width, height } }): SeenRoom[] => {
  const room = index === played.index ? null : roomOfCore(core), [across, down] = homeOf(index), home = [across + shift[0], down + shift[1]] as const;
  const part: Rect = { left: x, top: y, right: x + width, bottom: y + height };
  return room?.index === index ? [{ room, home, part, isPlayed: false, isInWay: false, shareAt: (atX, atY) => (isWithin(part, home[0] + atX, home[1] + atY) ? 1 : 0) }] : [];
})];

const isCovered = ({ part: { left, top, right, bottom } }: SeenRoom): boolean => right <= left || bottom <= top;

const isOver = ({ home: [left, top] }: SeenRoom, { home: [otherLeft, otherTop] }: SeenRoom): boolean => Math.abs(left - otherLeft) < ROOM_PX && Math.abs(top - otherTop) < ROOM_PX;

const seenRooms = (played: CoreRoom): readonly SeenRoom[] => {
  const all = allRooms(played);
  return all.map((one) => (isCovered(one) && all.some((other) => other !== one && isOver(one, other)) ? { ...one, isInWay: true } : one));
};

export { seenRooms };
