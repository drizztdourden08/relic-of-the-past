/* @layer shared-game @kind constants */
import { ROW_TILES } from '../maze-place.constants';

const UP = -ROW_TILES;
const DOWN = ROW_TILES;
const LEFT = -1;
const AROUND: readonly number[] = [UP, DOWN, LEFT, -LEFT];

export { AROUND, DOWN, LEFT, UP };
