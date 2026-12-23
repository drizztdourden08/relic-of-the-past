/* @layer renderer-components @kind logic */
import { HEX_COLUMNS, TILE_COLUMNS } from '../HexGrid.constants';
import type { HexTile } from '../HexGrid.type';

/** Every tile of a grid over length bytes: per row of sixteen, the row label then its bytes. */
const hexTiles = (length: number): HexTile[] => {
  const rows = Math.ceil(length / HEX_COLUMNS);
  return Array.from({ length: rows * TILE_COLUMNS }, (_, index): HexTile => {
    const row = Math.floor(index / TILE_COLUMNS);
    const column = index % TILE_COLUMNS;
    const offset = row * HEX_COLUMNS + column - 1;
    if (column === 0 || offset >= length) return { key: `row-${row}-${column}`, row, offset: null };
    return { key: `byte-${offset}`, row, offset };
  });
};

export { hexTiles };
