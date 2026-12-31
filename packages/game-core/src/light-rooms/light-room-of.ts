/* @layer bridge-wasm @kind logic */
import { lightRooms } from './light-rooms';

const lightRoomOf = (room: number): number => lightRooms.added.get(room)?.like ?? room;

export { lightRoomOf };
