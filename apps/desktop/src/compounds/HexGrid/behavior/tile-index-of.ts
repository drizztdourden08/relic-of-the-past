/* @layer renderer-components @kind logic */
import { HEX_COLUMNS, TILE_COLUMNS } from '../HexGrid.constants';

/** The position, among the tiles, of the byte at offset. */
const tileIndexOf = (offset: number): number => Math.floor(offset / HEX_COLUMNS) * TILE_COLUMNS + (offset % HEX_COLUMNS) + 1;

export { tileIndexOf };
