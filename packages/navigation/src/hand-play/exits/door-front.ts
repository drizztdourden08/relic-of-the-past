/* @layer bridge-wasm @kind logic */
import type { SimDoor } from '../../simulation/types/interactable.type';
import type { DoorFront } from './door-front.type';
import { DOOR_SIDE, SIDE_WALK } from '../hand-play.constants';

const doorFront = ({ direction, tiles }: SimDoor): DoorFront => {
  const { row, col } = tiles[0] ?? { row: 0, col: 0 };
  const side = DOOR_SIDE[direction];
  const isAcross = direction === 'n' || direction === 's';
  return {
    tile: isAcross ? { row, col: col + 1 } : { row: row + 1, col },
    walk: SIDE_WALK[side] ?? 'up',
    side,
    axis: isAcross ? 'col' : 'row',
    along: isAcross ? col : row,
    depth: isAcross ? row : col,
  };
};

export { doorFront };
