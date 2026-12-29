/* @layer shared-game @kind logic */
import {
  CLOCK_STEP_FRAMES, FRAMES_PER_SECOND, ORIGINAL_CLOCK_STEPS, ROOM_TO_SPARE, WALK_PER_CELL, WALK_START,
} from './clock.constants';
import type { MazeSettings } from './maze.type';

const clockOfWay = (wayCells: number, { fromWay, extraSeconds }: Pick<MazeSettings, 'fromWay' | 'extraSeconds'>): number => {
  if (!fromWay) return ORIGINAL_CLOCK_STEPS;
  const frames = (WALK_START + WALK_PER_CELL * wayCells) * ROOM_TO_SPARE + extraSeconds * FRAMES_PER_SECOND;
  return Math.ceil(frames / CLOCK_STEP_FRAMES);
};

export { clockOfWay };
