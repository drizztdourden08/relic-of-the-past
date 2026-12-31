/* @layer packages @kind logic */
import { CHEST } from './room-tables.constants';
import type { ChestInRoom } from './room-tables.type';
import { wordAt } from './word-at';

const chestsOf = (table: Uint8Array, room: number): ChestInRoom[] =>
  Array.from({ length: table.length / CHEST.bytes }, (_, row) => row * CHEST.bytes)
    .filter((at) => (wordAt(table, at) & ~CHEST.bigBit) === room)
    .map((at) => ({ item: table[at + 2] ?? 0, big: (wordAt(table, at) & CHEST.bigBit) !== 0 }));

export { chestsOf };
