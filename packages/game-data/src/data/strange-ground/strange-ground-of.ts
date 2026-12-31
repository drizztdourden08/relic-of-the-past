/* @layer shared-game-data @kind logic */
import { HASH_BASE, HEX, ROW, STRANGE_GROUND_FILES } from './strange-ground.constants';

const strangeGroundOf = (tileHash: number): number[] | null => {
  const rows = Object.values(STRANGE_GROUND_FILES)[0]?.tiles[tileHash.toString(HASH_BASE)];
  return rows ? Array.from(rows.matchAll(ROW), ([row]) => parseInt(row, HEX)) : null;
};

export { strangeGroundOf };
