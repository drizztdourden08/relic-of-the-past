/* @layer packages @kind types */
import type { GameRoom } from './game-room.type';
import type { ChestInRoom } from './room-tables.type';

interface ComposedRoom {
  room: GameRoom;
  chests: readonly ChestInRoom[];
}

export type { ComposedRoom };
