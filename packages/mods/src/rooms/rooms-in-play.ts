/* @layer packages @kind logic */
import type { ModRoom } from './mod-room.type';
import { roomKeyOf } from './room-key-of';
import type { RoomsInPlayInput } from './rooms-in-play.type';
import type { PlacedRoom } from './tables/room-tables.type';

const withoutDoor = (room: ModRoom): ModRoom => ({ ...room, door: undefined });

const roomsInPlay = ({ mods, taken, isSeed }: RoomsInPlayInput): PlacedRoom[] => {
  const all = mods.flatMap(({ id, rooms }) => Object.entries(rooms).map(([name, room]) => ({ number: room.changes ?? taken[roomKeyOf(id, name)], room })));
  const placed = all.flatMap(({ number, room }): PlacedRoom[] => (number === undefined ? [] : [{ number, room }]));
  const added = placed.filter(({ room }) => room.like !== undefined);
  if (isSeed) return added.map(({ number, room }) => ({ number, room: withoutDoor(room) }));
  return [...added, ...placed.filter(({ room }) => room.changes !== undefined)];
};

export { roomsInPlay };
