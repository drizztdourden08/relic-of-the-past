/* @layer packages @kind logic */
import { ROOM_NUMBERS } from '../mod-rooms.constants';

const entranceOf = (ownEntrances: number, room: number): number => ownEntrances + room - ROOM_NUMBERS.first;

export { entranceOf };
