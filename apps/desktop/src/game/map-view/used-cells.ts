/* @layer renderer-lib @kind logic */
import { MAP_FLOOR_ROOMS, MAP_SCREEN_CELLS } from '@rotp/game-data';
import type { MapBox } from '@app/compounds/HudMap';
import type { CellPoint } from './map-view.type';

const LEAST_CELLS = 2;

interface Span { from: number; size: number }

const span = (starts: readonly number[]): Span => {
  const first = Math.min(...starts) / MAP_SCREEN_CELLS;
  const count = Math.max(...starts) / MAP_SCREEN_CELLS - first + 1;
  const missing = Math.max(0, LEAST_CELLS - count);
  const from = Math.min(first, MAP_FLOOR_ROOMS - count - missing);
  return { from: from * MAP_SCREEN_CELLS, size: (count + missing) * MAP_SCREEN_CELLS };
};

const usedCells = (corners: readonly CellPoint[]): MapBox => {
  if (corners.length === 0) return { x: 0, y: 0, w: MAP_FLOOR_ROOMS * MAP_SCREEN_CELLS, h: MAP_FLOOR_ROOMS * MAP_SCREEN_CELLS };
  const [across, down] = [span(corners.map(({ x }) => x)), span(corners.map(({ y }) => y))];
  return { x: across.from, y: down.from, w: across.size, h: down.size };
};

export { usedCells };
