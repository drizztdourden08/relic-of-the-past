/* @layer shared-game @kind logic */
import type { MapRows } from '../../data';
import { MAP_SCREEN_CELLS } from '../../data';
import type { QuarterViews } from './map-view.type';
import { quarterOfCell } from './quarter-of-cell';

const HALF = MAP_SCREEN_CELLS / 2;
const LINES = Array.from({ length: HALF }, (_, line) => line);
const SHAPE = 's';

const boxOf = (rows: MapRows, quarter: number): readonly [number, number, number, number] => {
  const left = quarter % 2 === 0 ? 0 : HALF;
  const top = quarter < 2 ? 0 : HALF;
  const filled = LINES.flatMap((y) => LINES.filter((x) => (rows[top + y]?.[left + x] ?? ' ') !== ' ').map((x) => [left + x, top + y] as const));
  const xs = filled.map(([x]) => x);
  const ys = filled.map(([, y]) => y);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};

const shapeRows = (rows: MapRows, views: QuarterViews, isDark: boolean): MapRows => {
  if (views.every((view) => view === 'full')) return rows;
  const boxes = views.map((view, quarter) => (isDark && view === 'shape' ? boxOf(rows, quarter) : null));
  const signAt = (x: number, y: number): string => {
    const quarter = quarterOfCell([x, y]);
    const sign = rows[y]?.[x] ?? ' ';
    if (views[quarter] === 'full') return sign;
    if (views[quarter] === 'none') return ' ';
    const box = boxes[quarter];
    if (!box) return sign === ' ' ? ' ' : SHAPE;
    return x >= box[0] && y >= box[1] && x <= box[2] && y <= box[3] ? SHAPE : ' ';
  };
  return rows.map((_, y) => Array.from({ length: MAP_SCREEN_CELLS }, (__, x) => signAt(x, y)).join('').trimEnd());
};

export { shapeRows };
