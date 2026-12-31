/* @layer packages @kind logic */
import type { RoomTables, TableName } from './room-tables.type';
import { MOST_TABLE_BYTES } from './table-words.constants';

const appendTo = (tables: RoomTables, name: TableName, bytes: readonly number[]): number => {
  const before = tables[name];
  if (before.length + bytes.length > MOST_TABLE_BYTES) throw new Error(`The rooms of the mods are too large together: ${name}.`);
  const after = new Uint8Array(before.length + bytes.length);
  after.set(before);
  after.set(bytes, before.length);
  tables[name] = after;
  return before.length;
};

export { appendTo };
