/* @layer packages @kind logic */
import { COORDINATES_DOWN, ENTRANCE_TABLES, NO_PALACE, ROOM_PIXELS, ROOMS_IN_A_ROW } from './room-tables.constants';
import { entranceCount } from './entrance-count';
import type { RoomTables } from './room-tables.type';
import { setWord } from './set-word';
import { wordAt } from './word-at';

const putEntrance = (tables: RoomTables, { entrance, number, like }: { entrance: number; number: number; like: number }): void => {
  const count = entranceCount(tables);
  const from = Array.from({ length: count }, (_, row) => row).find((row) => wordAt(tables.kEntranceData_rooms, row * 2) === like);
  if (from === undefined) throw new Error(`Room ${like} has no entrance to start from.`);
  ENTRANCE_TABLES.forEach((name) => {
    const width = tables[name].length / count;
    tables[name].copyWithin(entrance * width, from * width, (from + 1) * width);
  });
  const across = ((number % ROOMS_IN_A_ROW) - (like % ROOMS_IN_A_ROW)) * ROOM_PIXELS;
  const down = (Math.floor(number / ROOMS_IN_A_ROW) - Math.floor(like / ROOMS_IN_A_ROW)) * ROOM_PIXELS;
  const move = (name: 'kEntranceData_scrollX' | 'kEntranceData_scrollY' | 'kEntranceData_playerX' | 'kEntranceData_playerY', by: number): void => {
    setWord(tables[name], entrance * 2, (wordAt(tables[name], entrance * 2) + by) & 0xffff);
  };
  move('kEntranceData_scrollX', across);
  move('kEntranceData_playerX', across);
  move('kEntranceData_scrollY', down);
  move('kEntranceData_playerY', down);
  const width = tables.kEntranceData_relativeCoords.length / count;
  for (let at = 0; at < width; at += 1) {
    const place = entrance * width + at;
    tables.kEntranceData_relativeCoords[place] = (tables.kEntranceData_relativeCoords[place] ?? 0) + ((at < COORDINATES_DOWN ? down : across) >> 8);
  }
  setWord(tables.kEntranceData_rooms, entrance * 2, number);
  tables.kEntranceData_palace[entrance] = NO_PALACE;
};

export { putEntrance };
