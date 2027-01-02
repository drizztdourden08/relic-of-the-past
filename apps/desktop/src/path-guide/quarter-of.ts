/* @layer renderer-lib @kind logic */
import type { PathSpot } from './path-guide.type';
import { QUARTER_CELLS } from './path-room.constants';

const quarterOf = ({ row, column }: Pick<PathSpot, 'row' | 'column'>): string =>
  `${Math.floor(row / QUARTER_CELLS)},${Math.floor(column / QUARTER_CELLS)}`;

export { quarterOf };
