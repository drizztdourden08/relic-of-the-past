/* @layer packages @kind logic */
import type { ModRoom } from './mod-room.type';
import { placedPeople } from './placed-people';
import { roomKeyOf } from './room-key-of';
import type { RoomsInPlayInput } from './rooms-in-play.type';
import type { PlacedRoom } from './tables/room-tables.type';

const withoutDoor = (room: ModRoom): ModRoom => ({ ...room, door: undefined });

const roomsInPlay = ({ mods, taken, isSeed, people = {}, items = {} }: RoomsInPlayInput): PlacedRoom[] => {
  const all = mods.flatMap(({ id, rooms }) => Object.entries(rooms).map(([name, room]) => ({
    number: room.changes ?? taken[roomKeyOf(id, name)], room, people: placedPeople(room.people, people[id] ?? {}), items: items[id] ?? {},
  })));
  const placed = all.flatMap(({ number, ...placedRoom }): PlacedRoom[] => (number === undefined ? [] : [{ number, ...placedRoom }]));
  const added = placed.filter(({ room }) => room.like !== undefined);
  if (isSeed) return added.map((one) => ({ ...one, room: withoutDoor(one.room) }));
  return [...added, ...placed.filter(({ room }) => room.changes !== undefined)];
};

export { roomsInPlay };
