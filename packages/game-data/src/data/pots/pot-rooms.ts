/* @layer shared-game-data @kind logic */
import { FIXED_GROUP, POT_FILES } from './pots.constants';
import type { PotRecord, PotRoom, PotRow } from './pots.type';

const potOf = ([position, secret, group = 0]: PotRow): PotRecord =>
  ({ position, secret, group: group > 0 ? group : null, isFixed: group === FIXED_GROUP });

const readRooms = (): PotRoom[] => Object.values(POT_FILES).flatMap((file) =>
  Object.entries(file).flatMap(([place, rooms]) =>
    Object.entries(rooms).map(([room, rows]) => ({ place, room: Number(room), pots: rows.map(potOf) }))));

let rooms: readonly PotRoom[] | null = null;

const potRooms = (): readonly PotRoom[] => {
  rooms ??= readRooms();
  return rooms;
};

export { potRooms };
