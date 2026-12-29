/* @layer shared-features @kind logic */
import { HOLLOW_MARK } from '../flying-tiles.constants';
import type { Drawing } from './layout.type';

const drawingOf = (rows: readonly string[]): Drawing => ({
  width: rows[0]?.length ?? 0,
  height: rows.length,
  tiles: rows.flatMap((row, y) => [...row].flatMap((mark, x) => (mark === HOLLOW_MARK ? [{ x, y }] : []))),
  has: (x, y) => rows[y]?.[x] === HOLLOW_MARK,
});

export { drawingOf };
