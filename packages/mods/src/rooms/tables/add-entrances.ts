/* @layer packages @kind logic */
import { ROOM_NUMBERS } from '../mod-rooms.constants';
import { appendTo } from './append-to';
import { entranceCount } from './entrance-count';
import { ENTRANCE_TABLES } from './room-tables.constants';
import type { RoomTables } from './room-tables.type';

const addEntrances = (tables: RoomTables): void => {
  const count = entranceCount(tables);
  ENTRANCE_TABLES.forEach((name) => {
    const width = tables[name].length / count;
    const first = [...tables[name].slice(0, width)];
    appendTo(tables, name, Array.from({ length: ROOM_NUMBERS.count + 1 }, () => first).flat());
  });
};

export { addEntrances };
