/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import { QUARTER_COLUMNS, QUARTER_ROW_SHIFT, SCREEN_PX } from './hand-play.constants';

const colOf = (screenIndex: number): number => screenIndex & QUARTER_COLUMNS;
const rowOf = (screenIndex: number): number => (screenIndex >> QUARTER_ROW_SHIFT) & QUARTER_COLUMNS;

const quarterInArea = (screenIndex: number, head: number): Point => ({
  x: (colOf(screenIndex) - colOf(head)) * SCREEN_PX,
  y: (rowOf(screenIndex) - rowOf(head)) * SCREEN_PX,
});

export { quarterInArea };
