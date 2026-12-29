/* @layer shared-game @kind logic */
import type { MapRows } from '../../data';
import { MAP_SCREEN_CELLS } from '../../data';
import { darkShape } from './dark-shape';
import { SHAPE_SIGN } from './map-view.constants';
import type { QuarterViews } from './map-view.type';
import { quarterOfCell } from './quarter-of-cell';

const shapeRows = (rows: MapRows, views: QuarterViews, isDark: boolean): MapRows => {
  if (views.every((view) => view === 'full')) return rows;
  const boxes = views.map((view, quarter) => (isDark && view === 'shape' ? darkShape(rows, quarter) : null));
  const signAt = (x: number, y: number): string => {
    const quarter = quarterOfCell([x, y]);
    const sign = rows[y]?.[x] ?? ' ';
    if (views[quarter] === 'full') return sign;
    if (views[quarter] === 'none') return ' ';
    const isInShape = boxes[quarter]?.([x, y]) ?? sign !== ' ';
    return isInShape ? SHAPE_SIGN : ' ';
  };
  return rows.map((_, y) => Array.from({ length: MAP_SCREEN_CELLS }, (__, x) => signAt(x, y)).join('').trimEnd());
};

export { shapeRows };
