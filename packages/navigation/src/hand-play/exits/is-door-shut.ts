/* @layer bridge-wasm @kind logic */
import type { WalkField, WalkFloor } from '@rotp/game-core';
import type { SimDoor } from '../../simulation/types/interactable.type';
import { doorFront } from './door-front';
import { BLAST_WALL_TYPE, DOOR_LENGTH, SHUT_CELLS } from './exits.constants';

const FLOORS: readonly WalkFloor[] = [0, 1];

const isDoorShut = ({ cellAt }: WalkField, door: SimDoor): boolean => {
  if (door.cellLock || (door.opened && door.nativeType === BLAST_WALL_TYPE)) return !door.opened;
  const { tile, axis } = doorFront(door);
  const isOpenOn = (floor: WalkFloor): boolean => {
    const lane = Array.from({ length: DOOR_LENGTH }, (_unused, deep) => (axis === 'col'
      ? cellAt(floor, tile.row + deep, tile.col)
      : cellAt(floor, tile.row, tile.col + deep)));
    return lane.includes('doorway') && !lane.some((cell) => SHUT_CELLS.includes(cell));
  };
  return !FLOORS.some(isOpenOn);
};

export { isDoorShut };
