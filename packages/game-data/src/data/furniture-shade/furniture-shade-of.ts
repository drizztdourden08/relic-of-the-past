/* @layer shared-game-data @kind logic */
import { FURNITURE_SHADE_FILES, HASH_BASE, HEX, ROW } from './furniture-shade.constants';

const furnitureShadeOf = (tileHash: number): number[] | null => {
  const rows = Object.values(FURNITURE_SHADE_FILES)[0]?.tiles[tileHash.toString(HASH_BASE)];
  return rows ? Array.from(rows.matchAll(ROW), ([row]) => parseInt(row, HEX)) : null;
};

export { furnitureShadeOf };
