/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { GRID } from './hand-play.constants';

const inGrid = ({ row, col }: GridPos, span: number = GRID): boolean => row >= 0 && row < span && col >= 0 && col < span;

export { inGrid };
