/* @layer shared-game @kind logic */
import { ROW_TILES } from './maze-place.constants';

const columnRowOf = (tile: number): { column: number; row: number } => ({ column: tile % ROW_TILES, row: Math.floor(tile / ROW_TILES) });

export { columnRowOf };
