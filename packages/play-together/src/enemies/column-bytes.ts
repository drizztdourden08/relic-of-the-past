/* @layer shared-together @kind logic */
import { COLUMNS, SLOTS } from './enemies.constants';

const columnBytes = {
  read: (block: Uint8Array, slot: number, columns: readonly number[]): Uint8Array => Uint8Array.from(columns, (column) => block[column * SLOTS + slot] ?? 0),
  write: (block: Uint8Array, slot: number, columns: readonly number[], bytes: Uint8Array): void => {
    columns.forEach((column, i) => { block[column * SLOTS + slot] = bytes[i] ?? 0; });
  },
  all: Array.from({ length: COLUMNS }, (_, column) => column),
};

export { columnBytes };
