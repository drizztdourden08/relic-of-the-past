/* @layer packages @kind logic */
import type { RoomTables, TableName } from './room-tables.type';
import { setWord } from './set-word';

const pointTo = (tables: RoomTables, name: TableName, row: number, value: number): void => { setWord(tables[name], row * 2, value); };

export { pointTo };
