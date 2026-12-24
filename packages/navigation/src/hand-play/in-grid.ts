/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { GRID } from './hand-play.constants';

const inGrid = ({ row, col }: GridPos): boolean => row >= 0 && row < GRID && col >= 0 && col < GRID;

export { inGrid };
