/* @layer packages @kind types */
import type { GameRoom } from './game-room.type';
import type { ChestInRoom } from './room-tables.type';

interface ChestItems {
  items: readonly ChestInRoom[];
  own: Readonly<Record<string, number>>;
}

interface ComposedRoom {
  room: GameRoom;
  chests: readonly ChestInRoom[];
}

export type { ChestItems, ComposedRoom };
