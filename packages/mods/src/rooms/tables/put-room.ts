/* @layer packages @kind logic */
import { PERSON_TYPE } from '../../people/mod-people.constants';
import { placedPeople } from '../placed-people';
import { appendTo } from './append-to';
import { chestsOf } from './chests-of';
import { composeRoom } from './compose-room';
import { peoplePictures } from './people-pictures';
import { pictureSetOf } from './picture-set-of';
import { pointTo } from './point-to';
import { putChests } from './put-chests';
import { putHeader } from './put-header';
import { putPeople } from './put-people';
import { readGameRoom } from './read-game-room';
import { roomBytes } from './room-bytes';
import type { PlacedRoom, RoomTables, UnseenPeople } from './room-tables.type';
import { wordAt } from './word-at';

const putRoom = (tables: RoomTables, placed: PlacedRoom, game: RoomTables): UnseenPeople => {
  const { number, room, people = placedPeople(room.people, {}), items = {} } = placed;
  const from = room.like ?? number;
  const own = pictureSetOf(tables, from);
  const { set, unseen } = people === undefined ? { set: own, unseen: [] } : peoplePictures(game, people.map(({ type }) => type).filter((type) => type !== PERSON_TYPE), own);
  const plan = readGameRoom(tables.kDungeonRoom, wordAt(tables.kDungeonRoomOffs, from * 2));
  const composed = composeRoom(plan, room, { items: chestsOf(tables.kDungeonRoomChests, from), own: items });
  const { bytes, doorsAt } = roomBytes(composed.room);
  const at = appendTo(tables, 'kDungeonRoom', bytes);
  pointTo(tables, 'kDungeonRoomOffs', number, at);
  pointTo(tables, 'kDungeonRoomDoorOffs', number, at + doorsAt);
  putHeader(tables, placed, { from, pictures: set });
  putChests(tables, number, composed.chests);
  if (room.like !== undefined || people !== undefined) putPeople(tables, number, people ?? []);
  if (room.like !== undefined) {
    pointTo(tables, 'kDungeonSecrets', number, appendTo(tables, 'kDungeonSecrets', [0xff, 0xff]));
    appendTo(tables, 'kDungeonPitsHurtPlayer', [number & 0xff, number >> 8]);
  }
  return { number, types: unseen };
};

export { putRoom };
