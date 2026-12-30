/* @layer renderer-lib @kind logic */
import type { RibbonPoint } from '@rotp/game-core';
import { CELL_LIFT, CELL_PX, FEET_DOWN, FEET_RIGHT } from './path-guide.constants';
import type { PathSpot } from './path-guide.type';

const pointOf = ({ row, column }: PathSpot, origin: RibbonPoint): RibbonPoint => ({
  x: origin.x + column * CELL_PX + FEET_RIGHT,
  y: origin.y + row * CELL_PX - CELL_LIFT + FEET_DOWN,
});

export { pointOf };
