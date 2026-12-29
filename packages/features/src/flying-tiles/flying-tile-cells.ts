/* @layer shared-features @kind logic */
import { EMPTY_CELL, ORDER_RADIX } from './flying-tiles.constants';
import type { FlyingTileCell } from './flying-tiles.type';

const flyingTileCells = (rows: readonly string[]): FlyingTileCell[] =>
  rows
    .flatMap((row, y) => [...row].map((mark, x) => ({ mark, x, y })))
    .filter(({ mark }) => mark !== EMPTY_CELL)
    .sort((a, b) => parseInt(a.mark, ORDER_RADIX) - parseInt(b.mark, ORDER_RADIX))
    .map(({ x, y }) => ({ x, y }));

export { flyingTileCells };
