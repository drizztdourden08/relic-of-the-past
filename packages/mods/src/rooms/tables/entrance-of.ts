/* @layer packages @kind logic */
import { ROOM_NUMBERS } from '../mod-rooms.constants';
import { ROOM_SPLIT } from '../room-split.constants';

const entranceOf = (ownEntrances: number, room: number): number => {
  const next = ownEntrances + room - ROOM_NUMBERS.first;
  return next < ROOM_SPLIT.beeShop.entrance ? next : next + 1;
};

export { entranceOf };
