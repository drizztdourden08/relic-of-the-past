/* @layer bridge-wasm @kind logic */
import { KIND } from '../ground-kinds/ground-kinds.constants';
import { ROLE } from '../ground-surfaces';
import type { FloorLand, Pairs } from '../ground-surfaces';
import { BOARD_LINE_INK, FLOOR, INK_MASK } from './room-floors.constants';
import type { FloorInks, FloorMarks } from './room-floors.type';

const markFloor = ({ floor, row, base, next }: FloorInks, lands: readonly FloorLand[], pairs: Pairs): FloorMarks | null => {
  const pairOf = (ink: number): number => pairs.numberOf(ink, ink === base ? next : base);
  if (floor === FLOOR.tiles) return { kind: KIND.paved, bytesOf: (ink) => [ROLE.floorTile, pairOf(ink), ink === base ? 1 : 0, 0] };
  if (floor === FLOOR.boards) return { kind: KIND.paved, bytesOf: (ink) => [(ink & INK_MASK) === BOARD_LINE_INK ? ROLE.boardLine : ROLE.board, pairOf(ink), 0, 0] };
  const isSand = floor === FLOOR.sand, land = lands.find((one) => one.row === row && one.isSand === isSand);
  if (!land) return null;
  return isSand ? { kind: KIND.grass, bytesOf: () => [ROLE.sand, 0, 0, land.slot] } : { kind: KIND.dirt, bytesOf: () => [0, 0, 0, land.slot] };
};

export { markFloor };
