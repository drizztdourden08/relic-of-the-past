/* @layer shared-game @kind logic */
import type { MapCell, MapRows } from '../../data';
import { QUARTER_CELLS, QUARTER_LINES } from './map-view.constants';

const darkShape = (rows: MapRows, quarter: number): ((cell: MapCell) => boolean) => {
  const left = quarter % 2 === 0 ? 0 : QUARTER_CELLS;
  const top = quarter < 2 ? 0 : QUARTER_CELLS;
  const isFilled = ([x, y]: MapCell): boolean => (rows[y]?.[x] ?? ' ') !== ' ';
  const filled = QUARTER_LINES.flatMap((y) => QUARTER_LINES.map((x): MapCell => [left + x, top + y])).filter(isFilled);
  const xs = filled.map(([x]) => x);
  const ys = filled.map(([, y]) => y);
  const [west, north, east, south] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  return ([x, y]) => x >= west && y >= north && x <= east && y <= south;
};

export { darkShape };
