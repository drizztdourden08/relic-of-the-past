/* @layer renderer-app @kind logic */
import type { lightRooms } from '@rotp/game-core';
import type { PlacedRoom } from '@rotp/mods';

const lightRoomsOf = (rooms: readonly PlacedRoom[]): (typeof lightRooms)['added'] =>
  new Map(rooms.flatMap(({ number, room: { like, bare } }) => (like === undefined ? [] : [[number, { like, isBare: bare }] as const])));

export { lightRoomsOf };
